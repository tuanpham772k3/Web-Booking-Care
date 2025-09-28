import bcrypt from "bcrypt";
import db from "../models/index";
import { where } from "sequelize";
import { raw } from "body-parser";
import e from "express";

const hashUserPassword = async (password) => {
    const saltRounds = 10;
    const salt = bcrypt.genSaltSync(saltRounds);
    return bcrypt.hashSync(password, salt);
};

const createNewUser = (data) => {
    return new Promise(async (resolve, reject) => {
        try {
            let hashPasswordFromBcrypt = await hashUserPassword(data.password);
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
            resolve("ok! create new user succeed");
        } catch (error) {
            reject(error);
        }
    });
};

const getAllUser = async () => {
    return new Promise(async (resolve, reject) => {
        try {
            const users = await db.User.findAll({
                raw: true,
            });
            resolve(users);
        } catch (error) {
            reject(error);
        }
    });
};

const getUserInfoById = (userId) => {
    return new Promise(async (resolve, reject) => {
        try {
            let user = await db.User.findOne({
                where: { id: userId },
                raw: true,
            });

            if (user) {
                resolve(user);
            } else {
                resolve({});
            }
        } catch (error) {
            reject(error);
        }
    });
};

const updateUser = async (data) => {
    try {
        const user = await db.User.findOne({
            where: { id: data.id },
        });
        if (user) {
            ((user.firstName = data.firstName),
                (user.lastName = data.lastName),
                (user.address = data.address),
                await user.save());

            const allUsers = await db.User.findAll();
            return allUsers;
        } else {
            return null; // không tìm thấy user
        }
    } catch (error) {
        console.log(error);
        throw error;
    }
};

module.exports = {
    createNewUser,
    getAllUser,
    getUserInfoById,
    updateUser,
};
