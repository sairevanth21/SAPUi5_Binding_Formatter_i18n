sap.ui.define([
    "anteric/training/controller/BaseController",
    "sap/ui/model/json/JSONModel",
    "sap/ui/model/resource/ResourceModel"
], function (BaseController, JSONModel, ResourceModel) {
    "use strict";

    return BaseController.extend("anteric.training.controller.Formatters", {
        onInit: function () {
            var oData = {
                "employee": {
                "firstname": "Sai",
                "lastname": "Revanth",
                "salary": 45676.89,
                "department": "Development",
                "empId":23456,
                dob:"2001/11/21",
                "Zipcode":521121   
            }};
            
            var oModel = new JSONModel();
            oModel.setData(oData);
            this.getView().setModel(oModel);

            const i18nModel = new ResourceModel({
                bundleName: "anteric.training.i18n.i18n"
        });
            this.getView().setModel(i18nModel, "i18n");
        },
        onAfterRendering: function() {
            const Oi18nModel = this.getView().getModel("i18n");
            var Odate = new Date();
            var sText = Oi18nModel.getResourceBundle().getText("mainTextDate",[Odate, 'ptext']);
            console.log(sText);
        }

    });
});