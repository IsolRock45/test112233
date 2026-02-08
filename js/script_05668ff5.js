function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function base64_encode(str) {
  return window.btoa(unescape(encodeURIComponent(str)));
}

function base64_decode(str) {
  return decodeURIComponent(escape(window.atob(str)));
}

function escapeSpecialChars(text) {
  return text
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'");
}

let blockId;

const recaptchaKey = '6Ld4xjkrAAAAAEVoGDM9BYPpF0TKCCrFwUEZL4e6';

function recaptchaInit() {
    if (typeof grecaptcha !== 'undefined' && recaptchaKey) {
        // Очищаем существующие инпуты reCAPTCHA
        document.querySelectorAll('input[name=recaptcha_response]').forEach(function (item) {
            item.value = '';
        });

        // Инициализация reCAPTCHA
        grecaptcha.ready(function () {
            grecaptcha.execute(recaptchaKey, { action: 'request' }).then(function (token) {
                var recaptchaNode = document.querySelectorAll('input[name=recaptcha_response]');
                var nodeLength = recaptchaNode.length;

                if (nodeLength) {
                    for (var i = 0; i < nodeLength; i++) {
                        recaptchaNode[i].value = token;
                    }
                }

                window.recaptchaInited = true;
            });
        });
    }
}

function sendMessage(e) {
  let post = {};

  post.fields = Object.assign({}, $("#form_reload_js form").serializeArray());

  for (var key of Object.keys(post.fields)) {
    post.fields[key].name = $("[name=" + post.fields[key].name + "]").attr(
      "data-name-field"
    );
  }

  post.properties = {
    title: $("#modal_cart_title").text(),
    calc: $("#gims-calc-price").attr("data-calc-info"),
  };

  post.recaptcha_response = $("input[name=recaptcha_response]").val();

  console.log(post);

  let evtButton = $(e.target);

  let evtForm = evtButton.closest(".modal_form").find("#form_reload_js");

  let requiredFields = evtForm.find("input[required]");
  requiredFields.removeAttr("style");
  $(".m-error").remove();
  let isValid = true;

  requiredFields.each(function () {
    let inputType = $(this).attr("name");

    if ($(this).val() === "") {
      isValid = false;
      $(this).css("border", "1px solid red");

      let inputTypeText = "";

      switch (inputType) {
        case "name":
          inputTypeText = "Имя";
          break;
        case "phone":
          inputTypeText = "Телефон";
          break;
        case "mail":
          inputTypeText = "Почта";
          break;
      }

      let errorMessage = `<span class="m-error" style="color: red; font-size: 12px; line-height: 50%; margin-bottom: 4px;">Поле "${inputTypeText}" не заполнено</span>`;

      let parent = $(this).parent();

      parent.prepend(errorMessage);
    }

    if((inputType === "phone" && $(this).val().length < 18)) {
      console.log("df")
      isValid = false;
        $(this).css("border", "1px solid red");

        let errorMessage = `<span class="m-error" style="color: red; font-size: 12px;">Проверьте правильность номера телефона</span>`;
        let parent = $(this).parent();
        parent.prepend(errorMessage);
    }

    if (inputType === "mail" && $(this).val().length !== 0) {
      let regexp =
        /^(([^А-яЁё<>()[\]\.,;:\s@\"]+(\.[^А-яЁё<>()[\]\.,;:\s@\"]+)*)|(\".+\"))@(([^А-яЁё<>()[\]\.,;:\s@\"]+\.)+[^А-яЁё<>()[\]\.,;:\s@\"]{2,})$/i;

      if (!$(this).val().match(regexp)) {
        isValid = false;
        $(this).css("border", "1px solid red");

        let errorMessage = `<span class="m-error" style="color: red; font-size: 12px;">Проверьте правильность написания электронной почты</span>`;
        let parent = $(this).parent();
        parent.prepend(errorMessage);
      }
    }
  });

console.log(post.recaptcha_response);
  if (!post.recaptcha_response) {
        isValid = false;
        let errorMessage = `<span class="m-error" style="color: red; font-size: 12px;">Ошибка reCAPTCHA: токен не получен.</span>`;
        evtForm.prepend(errorMessage);
    }


  if (isValid) {
    checkMetrica(blockId);
	evtForm.closest('.modal_form').find('.modal_btn').prop("disabled", true);
    BX.ajax
      .runComponentAction(
        "barsa.general:barsa.sealaw.modal.send",
        "sendMessage",
        {
          mode: "class",
          data: { post },
        }
      )
      .then(function (response) {
 		console.log(response);
        if (response.status === "success") {
          $(".message_main").show();
		  recaptchaInit();
        }
      },function (response) {

        if (response.status === "error") {
     let errorMessage = `<span class="m-error" style="color: red; font-size: 12px;">Ошибка проверки reCAPTCHA</span>`;
 	 evtForm.prepend(errorMessage);
        }
      });
  }
}

$("body").on("click", ".modal_close", function () {
  $("body").css("overflow", "auto");
  $(".modal_form").removeClass("active");
  sleep(300).then(() => {
    $(".modal_form").css("display", "none");
  });
});


let checkMetrica = function(id) {

  let hostName = window.location.hostname;

  // if (hostName.endsWith('morskogo.ru')) {
  //   if(id == 'kurs-gims') {
  //     ym(88088693,'reachGoal','gims');
  //   }
  //   if(id == 'praktika-gims') {
  //     ym(88088693,'reachGoal','gims');
  //   }
  //   if(id == 'yakhtennaya-shkola') {
  //     ym(88088693,'reachGoal','iyt');
  //   }
  //   if(id == 'kurs-kim') {
  //     ym(88088693,'reachGoal','profi');
  //   }
  //   if(id == 'uchebnye-pokhody') {
  //     ym(88088693,'reachGoal','travel');
  //   }
  //   if(id == 'podarochnye-sertifikaty') {
  //     ym(88088693,'reachGoal','gift');
  //   }
  //   if(id == 'charter') {
  //     ym(88088693,'reachGoal','charter');
  //   }
  //   if(id == 'instructor') {
  //     ym(88088693,'reachGoal','instructor');
  //   }
  //   if(id == 'ais') {
  //     ym(88088693,'reachGoal','ais');
  //   }
  //   if(id == 'vessel_reg') {
  //     ym(88088693,'reachGoal','vesselreg');
  //   }
  //   if(id == 'kontakty') {
  //     ym(88088693,'reachGoal','kontakty');
  //   }
  //   if(id == 'masterclass') {
  //     ym(88088693,'reachGoal','masterclass');
  //   }
  //   if(id == 'zayavka') {
  //     ym(88088693,'reachGoal','zayavka');
  //   }
  //   if(id == 'premium') {
  //     ym(88088693,'reachGoal','premium');
  //   }
  // }
if (hostName.endsWith('sea-law.ru') || hostName.endsWith('morskogo.ru')) {
    if(id == 'kurs-gims') {
        ym(34501380,'reachGoal','gims');
		ym(34501380,'reachGoal','form');
    }
    if(id == 'praktika-gims') {
        ym(34501380,'reachGoal','gims');
		ym(34501380,'reachGoal','form');
    }
    if(id == 'yakhtennaya-shkola') {
        ym(34501380,'reachGoal','iyt');
		ym(34501380,'reachGoal','form');
    }
    if(id == 'kurs-kim') {
        ym(34501380,'reachGoal','profi');
		ym(34501380,'reachGoal','form');
    }
    if(id == 'uchebnye-pokhody') {
      ym(34501380,'reachGoal','travel');
		ym(34501380,'reachGoal','form');
    }
    if(id == 'podarochnye-sertifikaty') {
      ym(34501380,'reachGoal','gift');
		ym(34501380,'reachGoal','form');
    }
    if(id == 'charter') {
      ym(34501380,'reachGoal','charter');
		ym(34501380,'reachGoal','form');
    }
    if(id == 'instructor') {
      ym(34501380,'reachGoal','instructor');
		ym(34501380,'reachGoal','form');
    }
    if(id == 'ais') {
      ym(34501380,'reachGoal','ais');
		ym(34501380,'reachGoal','form');
    }
    if(id == 'vessel_reg') {
      ym(34501380,'reachGoal','vesselreg');
		ym(34501380,'reachGoal','form');
    }
    if(id == 'kontakty') {
      ym(34501380,'reachGoal','kontakty');
		ym(34501380,'reachGoal','form');
    }
    if(id == 'masterclass') {
      ym(34501380,'reachGoal','masterclass');
		ym(34501380,'reachGoal','form');
    }
    if(id == 'zayavka') {
      ym(34501380,'reachGoal','zayavka');
		ym(34501380,'reachGoal','form');
    }
    if(id == 'premium') {
      ym(34501380,'reachGoal','premium');
		ym(34501380,'reachGoal','form');
    }
  }
}

$("body").on("click", ".open_modal", function (event) {
  event.preventDefault();
  $("body").css("overflow", "hidden");
	document.querySelector('#form_reload_js').querySelector("form").setAttribute('onsubmit', 'submit.disabled = true; return true;');


  let modalParameters = this.getAttribute("data-modal-parameters");

  let post = {
    code: modalParameters,
  };

  BX.ajax
    .runComponentAction("barsa.general:barsa.sealaw.modal.send", "reloadForm", {
      mode: "class",
      data: { post },
    })
    .then(function (response) {
      if (response.status === "success") {
        console.log(response);
        blockId = response.data.params.JS_FUNCTION;

        let fieldStr = "";
let fieldStr2 = "";
        let form_container = $("#form_reload_js form");
        form_container.html("");


        if (response.data.params.NAME_COURSE) {
          fieldStr = "";
          fieldStr += '<div class="form-group">';
          fieldStr +=
            '<h4 class="cart-title small-font-size pb-md-3" id="modal_cart_title">' +
            escapeSpecialChars(response.data.params.NAME_COURSE) +
            "</h4>";

          fieldStr += "</div>";



          fieldStr2 +=

			'<input type="hidden" name="select_title" value="' +
         response.data.params.NAME_COURSE.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/<[^>]*>/g, '') +
          '" data-name-field="Заголовок формы">';

			form_container.append(fieldStr);
          form_container.append(fieldStr2);
        }

        fieldStr =
          '<input type="hidden" name="select_site" value="' +
          window.location.hostname +
          '" data-name-field="Выбранный сайт">';
        form_container.append(fieldStr);

        response.data.fields.forEach((element) => {
          //console.log( element );
          fieldStr = "";
          fieldStr += '<div class="form-group">';
          switch (element.type) {
            case "text":
              if(element.name == 'phone') {
                // fieldStr +=
                // '<input type="' +
                // element.type +
                // '" name="' +
                // element.name +
                // '" class="form-control" placeholder="' +
                // element.placeholder +
                // '" data-name-field="' +
                // element.dataFieldName +
                // '" required>';

                fieldStr+=`<input class="form-control" type="${element.type}" name="${element.name}" placeholder="${element.placeholder}" data-name-field="${element.dataFieldName}" required  id="phone">`
              } else {
                fieldStr +=
                '<input type="' +
                element.type +
                '" name="' +
                element.name +
                '" class="form-control" placeholder="' +
                element.placeholder +
                '" data-name-field="' +
                element.dataFieldName +
                '" required>';
              }
              
              break;
            case "list":
              fieldStr += "<label>" + element.placeholder + "</label>";
              fieldStr +=
                '<select name="' +
                element.name +
                '" class="form-control" data-name-field="' +
                element.dataFieldName +
                '">';
              fieldStr +=
                '<option data-element-placeholder="y">' +
                element.placeholder +
                "</option>";
              element.values.forEach((option) => {
                if (option.parent != undefined) {
                  fieldStr +=
                    '<option value="' +
                    option.value +
                    '" data-parent="' +
                    option.parent +
                    '" style="display: none;">' +
                    option.text +
                    "</option>";
                } else {
                  if (option.select_childs != undefined) {
                    fieldStr +=
                      '<option value="' +
                      option.value +
                      '" data-select-childs="' +
                      option.select_childs +
                      '">' +
                      option.text +
                      "</option>";
                  } else {
                    fieldStr +=
                      '<option value="' +
                      option.value +
                      '">' +
                      option.text +
                      "</option>";
                  }
                }
              });
              fieldStr += "</select>";
              break;
          }
          fieldStr += "</div>";
          form_container.append(fieldStr);
        });

        fieldStr =
          '<div class="form-group"><textarea class="form-control" name="comment" data-name-field="Комментарий" placeholder="Ваш комментарий"></textarea></div>';
        form_container.append(fieldStr);
fieldStr =
          '<input type="hidden" data-sid="YCLID" name="form_hidden_55" value="">';
        form_container.append(fieldStr);

        fieldStr =
          '<input type="hidden" name="subscription" class="js-subscription-agree-hidden" data-name-field="Согласие на обновления" value="Не согласен получать">';
        form_container.append(fieldStr);

		fieldStr = '<input type="hidden" name="recaptcha_response" class="form-control" data-name-field="reCAPTCHA">';
                form_container.append(fieldStr);

	

		let ee = setInterval(function () {
          if ($('input[data-sid="YCLID"]')[0]) {
            console.log('Элемент найден');
            try {
              let clientYandexId = yaCounter34501380.getClientID();
              $('input[data-sid="YCLID"]').val(clientYandexId);
              console.log('ID записан: ' + clientYandexId);
              clearInterval(ee);
            } catch (e) {
              console.log('Ошибка получения Client ID: ' + e.message);
              clearInterval(ee);
            }
          } else {
            console.log('Элемент не найден');
          }
        }, 200);


        // $("#form_reload_js form").append('<input type="text" name="test" class="form-control" placeholder="Тест">');


          var phoneInputID = "input#phone";
          var phoneInput = document.querySelector(phoneInputID);
          var iti;
          
          if(phoneInputID) {
              iti = window.intlTelInput(phoneInput, {
              defaultCountry: 'ru',
              initialCountry: 'ru',
              // preferredCountries: ['ru', 'by', 'ua'],
              onlyCountries: ['ru'],
              
              // autoInsertDialCode: true,
              nationalMode: false,
              // initialCountry: "auto",
              // geoIpLookup: function(callback) {
              //     fetch("https://ipapi.co/json", {mode: "no-cors"})
              //     .then(function(res) { return res.json(); })
              //     .then(function(data) { callback(data.country_code); })
              //     .catch(function() { callback("ru"); });
              // },
      
          });
      
        let inputStartVal, currentCountry;

        function setMask() {
          
        }
      
        $(phoneInputID).on("countrychange", function(event) {
      
           // Get the selected country data to know which country is selected.
          var selectedCountryData = iti.getSelectedCountryData();
      
          // Get an example number for the selected country to use as placeholder.
          newPlaceholder = intlTelInputUtils.getExampleNumber(selectedCountryData.iso2, false, intlTelInputUtils.numberFormat.INTERNATIONAL);
      
          // Convert placeholder as exploitable mask by replacing all 1-9 numbers with 0s
      
          let placeholderArr = newPlaceholder.split(' ')
          // placeholderArr.shift()
          let modifiedArray = placeholderArr.map(function(val, index) {
              if(index > 0) {
                  return val.replace(/[1-9]/g, "0")
              }
      
              else {
                  return val
              }
          })

          modifiedArray[1] = `(${modifiedArray[1]})`
          console.log(modifiedArray)
      
          mask = modifiedArray.join(" ")
      
          // Apply the new mask for the input
          $(this).mask(mask);
      
          let startVal = "+" + selectedCountryData.dialCode
          inputStartVal = startVal
          currentCountry = selectedCountryData.iso2

          $(this).val(startVal)
      
        });
      
        iti.promise.then(function() {

          $(phoneInputID).trigger("countrychange");
        });
      
      
        $(phoneInputID).on('input', function(){
      
              if($(this).val() < inputStartVal) {
                  iti.setCountry(currentCountry)
                  $(this).val(inputStartVal)
              }
      
          });
          }

        $(".modal_form").css("display", "flex");
        sleep(100).then(() => {
          $(".modal_form").addClass("active");
			recaptchaInit();
        });
      }
    });
});

$("body").on("change", "[name=type_learning]", function (e) {
  $("select[name=date_learning]").prop("selectedIndex", 0);
  $("select[name=date_learning] option:not([data-element-placeholder=y])").css({
    display: "none",
  });
  let select_childs = $('option:contains("' + $(this).val() + '")').attr(
    "data-select-childs"
  );
  $("select[name=date_learning] option[data-parent=" + select_childs + "]").css(
    { display: "block" }
  );
  //console.log();
});

$(document).on("input", "#form_reload_js input[name=phone]", function () {
  let input = $(this);
  newVal = input
    .val()
    .replace(/[^0-9+() -]/g, "")
    .replace(/(\  *?)\  */g, "$1");
  input.val(newVal);
});

$(document).on("input", "#form_reload_js input[name=name]", function () {
  let input = $(this);
  newVal = input
    .val()
    .replace(/[^A-Za-zА-яЁё ]/g, "")
    .replace(/(\  *?)\  */g, "$1");
  input.val(newVal);
});

$(document).on("input", "#form_reload_js input[name=mail]", function () {
  let input = $(this);
  newVal = input.val().replace(/[><'"&=+,]/g, "");
  input.val(newVal);
});

$(document).on("input", "#form_reload_js textarea[name=comment]", function () {
  let input = $(this);
  newVal = input
    .val()
    .replace(/[^A-Za-zА-яЁё0-9;:+=.,"' ]/g, "")
    .replace(/(\  *?)\  */g, "$1");
  input.val(newVal);
});
