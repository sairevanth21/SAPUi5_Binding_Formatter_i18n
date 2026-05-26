sap.ui.define([
    "anteric/training/controller/BaseController",
    "sap/ui/model/json/JSONModel"
], function (BaseController, JSONModel) {
    "use strict";

    return BaseController.extend("anteric.training.controller.ElementBinding", {

        onInit: function () {
            var oModel = new JSONModel();
            oModel.loadData("model/employees.json");
            this.getView().setModel(oModel);
        },

        onChange: function (oEvent) {

            var oSelectedItem = oEvent.getParameter("selectedItem");

            if (oSelectedItem) {
                var sPath = oSelectedItem.getBindingContext().getPath();

                // THIS IS THE KEY LINE (Element Binding)
                this.getView().bindContext(sPath);
            }
        }
    });
});