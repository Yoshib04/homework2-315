import {changePage} from "../model/model.js";

function initListeners() {
   $("nav a").on("click", (e) => {
      e.preventDefault();
      let btnId = e.currentTarget.id;
      changePage(btnId);
   });
}

$(document).ready(function() {
   changePage("home");
   initListeners();
});
