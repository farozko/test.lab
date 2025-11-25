$(function () {
    $('.col-check').hide();
    $('#btn-admin').on('click', function () {
        if ($("#toolbar-admin").is(":visible")) {
            $("#toolbar-admin").hide();
            $(".col-check").hide();
        }
        else {
            $("#toolbar-admin").show();
            $(".col-check").show();
        }
    });

    $('#btn-online').on('click', function () {
        $('table tr').filter(':has(:checkbox:checked)').find('td').parent().removeClass().addClass('success');
        $('table tr').filter(':has(:checkbox:checked)').find('td.status').text('online');
    });
    $('#btn-offline').on('click', function () {
        $('table tr').filter(':has(:checkbox:checked)').find('td').parent().removeClass().addClass('warning');
        $('table tr').filter(':has(:checkbox:checked)').find('td.status').text('offline');
    });
    $('#btn-out-of-order').on('click', function () {
        $('table tr').filter(':has(:checkbox:checked)').find('td').parent().removeClass().addClass('danger');
        $('table tr').filter(':has(:checkbox:checked)').find('td.status').text('out of order');
    });

});

$(document).ready(function () {
    getServers('id');
});

var html = '<tr class="STATUS">' +
    '<td class="col-check"><input type="checkbox" class="form-check-input"/></td>' +
    '<td>HOSTNAME</td>' +
    '<td>IP</td>' +
    '<td>MAC</td>' +
    '<td class="status">ONLINE</td>' +
    '<td>DESCRIPTION</td>' +
    '</tr>';

function getServers(column) {
    $.get("SqlInjectionMitigations/servers?column=" + column, function (result, status) {
        $("#servers").empty();
        for (var i = 0; i < result.length; i++) {
            // ВИПРАВЛЕНО: Екрануємо result[i].id
            var server = html.replace('ID', htmlEncode(result[i].id)); 
            
            var status = "success";
            if (result[i].status === 'offline') {
                status = "danger";
            }
            
            server = server.replace('ONLINE', status);
            server = server.replace('STATUS', status);
            
            // ВИПРАВЛЕНО: Екрануємо всі невалідовані дані
            server = server.replace('HOSTNAME', htmlEncode(result[i].hostname)); 
            server = server.replace('IP', htmlEncode(result[i].ip));             
            server = server.replace('MAC', htmlEncode(result[i].mac));           
            server = server.replace('DESCRIPTION', htmlEncode(result[i].description)); 
            
            $("#servers").append(server);
        }

    });
}

// ДОДАНО: Функція для HTML-екранування, що запобігає XSS
function htmlEncode(str) { 
    if (str === null) return "";
    return String(str).replace(/[&<>"']/g, function(m) {
        return {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        }[m];
    });
}