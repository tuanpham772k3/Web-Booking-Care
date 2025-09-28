import { where } from "sequelize";
import db from "../models/index";
import bcrypt from "bcrypt";
import { raw } from "body-parser";

const hashUserPassword = async (password) => {
    const saltRounds = 10;
    const salt = bcrypt.genSaltSync(saltRounds);
    return bcrypt.hashSync(password, salt);
};

const handleUserLogin = (email, password) => {
    return new Promise(async (resolve, reject) => {
        try {
            let userData = {};

            let isExist = await checkUserEmail(email);
            if (isExist) {
                let user = await db.User.findOne({
                    attributes: ["email", "password", "roleId"],
                    where: { email: email },
                    raw: true,
                });

                if (user) {
                    let check = bcrypt.compareSync(password, user.password); // true
                    if (check) {
                        userData.errCode = 0;
                        userData.errMessage = "Ok";
                        console.log(user);

                        delete user.password;
                        userData.user = user;
                    } else {
                        userData.errCode = 3;
                        userData.errMessage = "Wrong password";
                    }
                } else {
                    userData.errCode = 2;
                    userData.errMessage = "User not found~";
                }
            } else {
                userData.errCode = 1;
                userData.errMessage = "Your Email isn't exist in your system. Plz try other email";
            }
            resolve(userData);
        } catch (e) {
            reject(e);
        }
    });
};

const checkUserEmail = (userEmail) => {
    return new Promise(async (resolve, reject) => {
        try {
            let user = await db.User.findOne({
                where: { email: userEmail },
            });
            resolve(!!user);
        } catch (e) {
            reject(e);
        }
    });
};

const getAllUsers = (userId) => {
    return new Promise(async (resolve, reject) => {
        try {
            let users = "";
            if (userId === "ALL") {
                users = await db.User.findAll({
                    attributes: { exclude: ["password"] },
                });
            }
            if (userId && userId !== "ALL") {
                users = await db.User.findOne({
                    attributes: { exclude: ["password"] },
                    where: { id: userId },
                });
            }
            resolve(users);
        } catch (error) {
            reject(error);
        }
    });
};

const createNewUser = (data) => {
    return new Promise(async (resolve, reject) => {
        try {
            const check = await checkUserEmail(data.email);

            if (check === true) {
                resolve({
                    errCode: 1,
                    errMessage: "Your email already in use. Pls enter a new email",
                });
            } else {
                const hashPasswordFromBcrypt = await hashUserPassword(data.password);
                await db.User.create({
                    email: data.email,
                    password: hashPasswordFromBcrypt,
                    firstName: data.firstName,
                    lastName: data.lastName,
                    address: data.address,
                    gender: data.gender === "1" ? true : false,
                    roleId: data.roleId,
                    phoneNumber: data.phoneNumber,
                });
            }

            resolve({
                errCode: 0,
                errMessage: "Oke",
            });
        } catch (error) {
            reject(error);
        }
    });
};

const deleteUserById = (userId) => {
    return new Promise(async (resolve, reject) => {
        try {
            const foundUser = await db.User.findOne({
                where: { id: userId },
            });

            if (!foundUser) {
                resolve({
                    errCode: 2,
                    errMessage: "User not found",
                });
            }

            await db.User.destroy({
                where: { id: userId },
            });

            resolve({
                errCode: 0,
                errMessage: "User is deleted",
            });
        } catch (error) {
            reject(error);
        }
    });
};

const editUserData = (data) => {
    return new Promise(async (resolve, reject) => {
        try {
            if (!data.id) {
                resolve({
                    errCode: 1,
                    errMessage: "The id isn't exist",
                });
            }

            const user = await db.User.findOne({
                where: { id: data.id },
                raw: false,
            });

            if (user) {
                ((user.firstName = data.firstName),
                    (user.lastName = data.lastName),
                    (user.address = data.address),
                    await user.save());

                resolve({
                    errCode: 0,
                    errMessage: "Update user succeed",
                });
            } else {
                resolve({
                    errCode: 2,
                    errMessage: "User not found",
                });
            }
        } catch (error) {
            reject(error);
        }
    });
};

const getAllCodeService = (typeInput) => {
    return new Promise(async (resolve, reject) => {
        try {
            if (!typeInput) {
                resolve({
                    errCode: 1,
                    errMessage: "Missing required parameters",
                });
            } else {
                let res = {};
                let allcode = await db.Allcode.findAll({
                    where: { type: typeInput },
                });
                res.errCode = 0;
                res.data = allcode;
                resolve(res);
            }
        } catch (e) {
            reject(e);
        }
    });
};

module.exports = {
    handleUserLogin,
    getAllUsers,
    createNewUser,
    editUserData,
    deleteUserById,
    getAllCodeService,
};
