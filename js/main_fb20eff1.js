$(document).ready(function () {
  $('.cabinet-card__info-copy').on('click', function () {
    let value = $(this).parent().text().trim();
    navigator.clipboard.writeText(value).then(function () {
        $('.message-copy').addClass('is-visible')
        setTimeout(function() {
            $('.message-copy').removeClass('is-visible');
        }, 500);
    });
  });
});

function prettify(num) {
  var n = num.toString();
  var separator = ' ';
  return n.replace(/(\d{1,3}(?=(?:\d\d\d)+(?!\d)))/g, '$1' + separator);
}

$(document).on('change', '.js-tip-check', function () {
  let self = $(this);
  let parent = self.closest('.worksheet-form__accordion');
  let tip = parent.find('.worksheet-form__accordion-hidden');
  let res = 0;

  if (self.is(':checked')) {
    parent.addClass('is-active');
    tip.slideDown();
  } else {
    parent.removeClass('is-active');
    tip.slideUp();
  }

  $('.js-tip-check:checked').each(function () {
    res += Number($(this).attr('data-price'));
  });

  $('.worksheet-form__total span:first').text(prettify(res));
});

$(document).ready(function () {
  $('.js-tip-check').each(function () {
    let self = $(this);
    let price = self.attr('data-price');
    let parent = self.closest('.worksheet-form__accordion');

    if (self.is(':checked')) {
      parent.find('.worksheet-form__accordion-hidden').slideDown();
      parent.addClass('is-active');
      $(".worksheet-form__total span:first").text(prettify(price));
    }
  });
});

$(document).on('change', '.js-type-change-check', function () {
  if ($(this).is(':checked')) {
    let type = $(this).attr('data-type');
    $('.worksheet-form__changing').removeClass('is-active');
    $(`.js-tip-check`).prop('checked', false).trigger('change');
    $(`.worksheet-form__changing[data-type=${type}]`).addClass('is-active');
    let firstInput = $(`.worksheet-form__changing[data-type=${type}]`).find('input[type=checkbox]:first');
    firstInput.prop('checked', true);
    firstInput.closest('.worksheet-form__accordion').find('.worksheet-form__accordion-hidden').slideDown();
  }
});

$(document).on('click', '.shedules-filter__clear', function() {
  $(this).parent().find('input[type=checkbox]').prop('checked', false).trigger('change');
  $(this).parent().find('input[type=checkbox][value="all"]').prop('checked', true).trigger('change');
  $('.shedules-card').removeClass('hidden');
  $('.shedules-body__group').removeAttr('style');
  $('.shedules-empty-message').addClass('hidden');
})

$(document).on('click', '.faq-qst', function() {
  $(this).parent().find('.faq-answ').slideToggle();
  $(this).toggleClass('is-active');
})