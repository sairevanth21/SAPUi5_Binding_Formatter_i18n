sap.ui.define([
    "anteric/training/controller/BaseController",

], function (BaseController) {
    "use strict";

    return BaseController.extend("anteric.training.controller.App", {

        onInit: function () {
            console.log("onInit function called")
        },

        // onButtonPress: function () {
        //     alert("Button Clicked");
        //  },

        onBeforeRendering: function () {
            console.log("onAfterRendering function called");
        },

        onAfterRendering: function () {
            console.log("onAfterRendering function called");
        },

        onExit: function () {
            console.log("onExit function called")
        },
        
    });

});