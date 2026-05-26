sap.ui.define([
    "anteric/training/controller/BaseController",
    "sap/ui/model/json/JSONModel"
], function (BaseController, JSONModel) {
    "use strict";

    return BaseController.extend("anteric.training.controller.Datatypes", {

        onInit: function () {

           let oData = {
            employee:{
              "firstName":"John",
              "lastName":"Doe",
              "age":30,
              "salary":50000.50,
              "department":"Development",
              "empId":43556,
              "dob":"2001/11/21",
              "Zipcode":521321
            },
            "company":{"numberofEmployees":1234}
           }

            var oModel = new JSONModel();
            oModel.setData(oData);
            this.getView().setModel(oModel);
            // sap.ui.getCore().getMessageManager().registerObject(oView, true);

        }, onError: function(oEvent) {
            var sErrorMessage = oEvent.getParameter("message");
            // console.error("Error Occurred:" + sErrorMessage);
            sap.m.MessageToast.show("An Error Occurred:" +sErrorMessage);

            let oElement = oEvent.getParameter("element");
            oElement.setValueState(sap.ui.core.ValueState.Warning);
            oElement.serValueStateText("Please Enter A Valid Value")
        }

    });
});