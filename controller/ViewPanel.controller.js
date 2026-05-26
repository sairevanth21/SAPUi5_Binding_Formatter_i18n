sap.ui.define([
    "anteric/training/controller/BaseController",
    "sap/ui/model/json/JSONModel"
], function (BaseController, JSONModel) {
    "use strict";

    return BaseController.extend("anteric.training.controller.ViewPanel", {

        onInit: function () {
            //Define Local Model in JS
            var oData = {
                "firstName": "John",
                "enabled": false,
                "companies":[
                    {
                        "name":"AntericInfo",
                        "country":"India",
                        "city":"Hyderabad",
                        "Status":"Success"
                    },
                    {
                        "name":"Tesla",
                        "country":"USA",

                        "city":"Newyork",
                        "Status":"Error"
                    },
                    {
                        "name":"Infosys",
                        "country":"India",
                        "city":"Banglore",
                        "Status":"Warning"
                    },

                ]
            };
            var oModel = new JSONModel(); //Creating Model Instance
              oModel.setData(oData);  //Setting Data to the Model
              //Set The Model To The View
            this.getView().setModel(oModel);

            const oModelConnections = new JSONModel();
                //  Setting the Data to the model
                oModelConnections.loadData("model/data.json");
                //  setting the model to the view
                this.getView().setModel(oModelConnections,"connections");
        },
        onchange(oEvent){
            debugger;
            //Get the Model From The View
            var oModel = this.getView().getModel();
            //Set the Value to the Model
            console.log(oModel.getProperty("/firstName"));
        }
    });     
});



// sap.ui.define([
//     "anteric/training/controller/BaseController",
//     "sap/ui/model/json/JSONModel"
// ], function (BaseController, JSONModel) {
//     "use strict";

//     return BaseController.extend("anteric.training.controller.ViewPanel", {

//         onInit: function () {
//             var oData = {
//                 data: [
//                     {
//                         carrId: "Indio",
//                         connId: "0017",
//                         cityFrom: "New York",
//                         cityTo: "San Francisco",
//                         "Status":"Success"
//                     },
//                     {
//                         carrId: "Air India",
//                         connId: "0020",
//                         cityFrom: "Rome",
//                         cityTo: "Frankfurt",
//                         "Status":"Error"
//                     },
//                     {
//                         carrId: "AirAsia India",
//                         connId: "0030",
//                         cityFrom: "Tokyo",
//                         cityTo: "Frankfurt",
//                         "Status":"Warning"
//                     },
//                     {
//                         carrId: "Deccan Charters",
//                         connId: "0040",
//                         cityFrom: "Delhi",
//                         cityTo: "Mumbai",
//                         "Status":"Error"
//                     }
//                 ]
//             };

//             var oModel = new JSONModel();
//             oModel.setData(oData);

//             this.getView().setModel(oModel, "connections");
//         }

//     });
// });
