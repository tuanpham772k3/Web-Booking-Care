import express from "express";
import db from "../models/index";
import CRUDService from "../services/CRUDService";

const getHomePage = async (req, res) => {
    try {
        let data = await db.User.findAll();
        return res.render("homePage.ejs", {
            data: JSON.stringify(data),
        });
    } catch (error) {
        console.log(error);
    }
};

const getCRUD = (req, res) => {
    return res.render("crud.ejs");
};

const postCRUD = async (req, res) => {
    const message = await CRUDService.createNewUser(req.body);
    console.log(message);
    return res.send("create user success!!");
};

const getDisplayCRUD = async (req, res) => {
    const data = await CRUDService.getAllUser();
    return res.render("displayCRUD.ejs", {
        dataTable: data,
    });
};

const getEditCRUD = async (req, res) => {
    const userId = req.query.id;
    console.log(req.query);
    if (userId) {
        const userData = await CRUDService.getUserInfoById(userId);
        console.log("---------------------");
        console.log(userData);
        console.log("---------------------");

        return res.render("editCRUD.ejs", {
            data: userData,
        });
    } else {
        return res.send("User not found");
    }
};

const putCRUD = async (req, res) => {
    const data = req.body;
    const allUsers = await CRUDService.updateUser(data);
    return res.render("displayCRUD.ejs", {
        dataTable: allUsers,
    });
};

module.exports = {
    getHomePage,
    getCRUD,
    postCRUD,
    getDisplayCRUD,
    getEditCRUD,
    putCRUD,
};
