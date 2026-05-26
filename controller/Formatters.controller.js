sap.ui.define([
    "anteric/training/controller/BaseController",
    "sap/ui/model/json/JSONModel",
    "anteric/training/util/formatter"
], function (BaseController, JSONModel, formatter) {
    "use strict";

    return BaseController.extend("anteric.training.controller.Formatters", {
        formatter: formatter,
        onInit: function () {
            var oModel = new JSONModel();
            oModel.loadData("model/Flights.json");
            this.getView().setModel(oModel);
        },

        carrName(sCarrId){
            switch (sCarrId){
                case "AI":
                    return "Air India";
                case "BA":
                    return "British Airways";
                case "LH":
                    return "Lufthansa"
                default:
                    return sCarrId;
            }

        }

    });
});