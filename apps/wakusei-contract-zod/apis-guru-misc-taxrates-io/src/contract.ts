import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getV1TaxCountrycode: oc
    .route({
      method: 'GET',
      path: '/v1/tax/countrycode',
      tags: ['v1/tax'],
      summary: 'Tax rates by Country Code',
      description:
        "Get request. This method returns all tax rates for country discovered based on country code. The country code must be 2 letters ISO 3166-1 alfa-2 country code (see <a href=\"https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes\">here</a> for more information). You can use 'filter' parameter to narrow results to selected type of tax\n<p>For US sales tax you can filter the tax rate you want for each state or zip code with one of the following: (they are case sensitive)</p>\n<ul>\n  <li>CombinedRate</li>\n  <li>StateRate</li>\n  <li>CountyRate</li>\n  <li>CityRate</li>\n  <li>SpecialRate</li>\n</ul>\n<pre><code class=\"js\">var taxrates_endpoint = 'tax/countrycode';\n  var taxrates_params = {'domain':'api.taxrates.io', 'country_code':'IE', 'product_code':'C010'};\n  var taxrates_url = '/api/v1/';\n  if ( localStorage.getItem(\"Taxrates_API_Client_Secret\") ){\n  jQuery.support.cors = true;\n  jQuery.ajax({\n      url: taxrates_url+taxrates_endpoint,\n      type: 'get',\n      method: 'get',\n      dataType: \"json\",\n      data: taxrates_params,\n      beforeSend: function (request) {\n              request.withCredentials = true;\n              request.setRequestHeader(\"Authorization\", \"Apikey \" + localStorage.getItem(\"Taxrates_API_Client_Secret\"));\n      },\n      headers: {\n        \"accept\": \"application/json\"\n      },\n      contentType: 'application/json; charset=utf-8',\n      success: function (data) {\n        //Maintain errors inside success because the API may return 200 in general, but different code inside\n          if(data.ErrorCode=='404' || data.ErrorCode=='500'){\n            //Maintain errors here\n            console.log(data.ErrorMessage);\n            return false;\n          }else{\n            var rates = [];\n            var i=0;\n            jQuery.each(data, function(k, v) {\n                if(v.hasOwnProperty(\"taxes\")){\n                    jQuery.each(v.taxes, function(m, w) {\n                        rates[i] = [];\n                        //Only showing standard rate type\n                        if( w.Type == \"standard\" ){\n                            rates[i][0] = w.Country;\n                            rates[i][1] = w.Type;\n                            rates[i][2] = w.data_value;\n                            i++;\n                        }\n                    });\n                }\n            //Now you have all your rates inside rates variable.\n            }).fail(function(xhr) {\n                    //Maintain your errors here\n                    return false;\n            });\n            return true;\n  }else{\n    //Not logged into taxrates.io\n    //Maintain your errors here\n    return false;\n  }</code></pre>\n",
      successDescription: 'Success',
    })
    .input(
      z.object({
        domain: z
          .string()
          .meta({ examples: ['api.taxrates.io'] })
          .exactOptional(),
        country_code: z
          .string()
          .meta({ examples: ['US'] })
          .exactOptional(),
        filter: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
        zip: z
          .string()
          .meta({ examples: ['71642'] })
          .exactOptional(),
        'product_codes[]': z
          .string()
          .meta({ examples: ['C010'] })
          .exactOptional(),
        'province ': z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
        date: z
          .string()
          .meta({ examples: ['2020-09-02'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        country_name: z
          .string()
          .meta({ examples: ['<string>'] })
          .exactOptional(),
        taxes: z
          .array(
            z.object({
              Country: z
                .string()
                .meta({ examples: ['<string>'] })
                .exactOptional(),
              Type: z
                .string()
                .meta({ examples: ['<string>'] })
                .exactOptional(),
              data_name: z
                .string()
                .meta({ examples: ['<string>'] })
                .exactOptional(),
              data_value: z
                .string()
                .meta({ examples: ['<string>'] })
                .exactOptional(),
            }),
          )
          .meta({
            examples: [
              [
                {
                  Country: '<string>',
                  Type: '<string>',
                  data_name: '<string>',
                  data_value: '<string>',
                },
                {
                  Country: '<string>',
                  Type: '<string>',
                  data_name: '<string>',
                  data_value: '<string>',
                },
              ],
            ],
          })
          .exactOptional(),
      }),
    ),
  getV1TaxIp: oc
    .route({
      method: 'GET',
      path: '/v1/tax/ip',
      tags: ['v1/tax'],
      summary: 'Tax rates by IP address',
      description:
        "Get request. This method returns all tax rates for country discovered on either your IP address or IP address param. The IP param is not required. When empty, the taxrates.io will try to discover your IP address and based on this will retrieve the tax rates. You can use 'filter' parameter to narrow results to selected type of tax\n<p>For US sales tax you can filter the tax rate you want for each state or zip code with one of the following: (they are case sensitive)</p>\n<ul>\n  <li>CombinedRate</li>\n  <li>StateRate</li>\n  <li>CountyRate</li>\n  <li>CityRate</li>\n  <li>SpecialRate</li>\n</ul>\n<pre><code class=\"js\">var taxrates_endpoint = 'tax/ip';\n  var taxrates_params = {'domain':'api.taxrates.io', 'ip':'208.80.152.201', 'product_code':'C010'};\n  var taxrates_url = '/api/v1/';\n  if ( localStorage.getItem(\"Taxrates_API_Client_Secret\") ){\n  jQuery.support.cors = true;\n  jQuery.ajax({\n      url: taxrates_url+taxrates_endpoint,\n      type: 'get',\n      method: 'get',\n      dataType: \"json\",\n      data: taxrates_params,\n      beforeSend: function (request) {\n              request.withCredentials = true;\n              request.setRequestHeader(\"Authorization\", \"Apikey \" + localStorage.getItem(\"Taxrates_API_Client_Secret\"));\n      },\n      headers: {\n        \"accept\": \"application/json\"\n      },\n      contentType: 'application/json; charset=utf-8',\n      success: function (data) {\n        //Maintain errors inside success because the API may return 200 in general, but different code inside\n          if(data.ErrorCode=='404' || data.ErrorCode=='500'){\n            //Maintain errors here\n            console.log(data.ErrorMessage);\n            return false;\n          }else{\n            var rates = [];\n            var i=0;\n            jQuery.each(data, function(k, v) {\n                if(v.hasOwnProperty(\"taxes\")){\n                    jQuery.each(v.taxes, function(m, w) {\n                        rates[i] = [];\n                        //Only showing standard rate type\n                        if( w.Type == \"standard\" ){\n                            rates[i][0] = w.Country;\n                            rates[i][1] = w.Type;\n                            rates[i][2] = w.data_value;\n                            i++;\n                        }\n                    });\n                }\n            //Now you have all your rates inside rates variable.\n            }).fail(function(xhr) {\n                    //Maintain your errors here\n                    return false;\n            });\n            return true;\n  }else{\n    //Not logged into taxrates.io\n    //Maintain your errors here\n    return false;\n  }</code></pre>\n",
      successDescription: 'An array of tax rates for VAT, GST & TAX',
    })
    .input(
      z.object({
        domain: z
          .string()
          .meta({ examples: ['api.taxrates.io'] })
          .exactOptional(),
        ip: z
          .string()
          .meta({ examples: ['86.139.70.49'] })
          .exactOptional(),
        filter: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
        zip: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
        product_code: z
          .string()
          .meta({ examples: ['C010'] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .array(
          z.object({
            country_name: z
              .string()
              .meta({ examples: ['<string>'] })
              .exactOptional(),
            taxes: z
              .array(
                z.object({
                  Country: z
                    .string()
                    .meta({ examples: ['<string>'] })
                    .exactOptional(),
                  Type: z
                    .string()
                    .meta({ examples: ['<string>'] })
                    .exactOptional(),
                  data_name: z
                    .string()
                    .meta({ examples: ['<string>'] })
                    .exactOptional(),
                  data_value: z
                    .string()
                    .meta({ examples: ['<string>'] })
                    .exactOptional(),
                }),
              )
              .meta({
                examples: [
                  [
                    {
                      Country: '<string>',
                      Type: '<string>',
                      data_name: '<string>',
                      data_value: '<string>',
                    },
                    {
                      Country: '<string>',
                      Type: '<string>',
                      data_name: '<string>',
                      data_value: '<string>',
                    },
                  ],
                ],
              })
              .exactOptional(),
          }),
        )
        .meta({
          examples: [
            [
              {
                country_name: '<string>',
                taxes: [
                  {
                    Country: '<string>',
                    Type: '<string>',
                    data_name: '<string>',
                    data_value: '<string>',
                  },
                  {
                    Country: '<string>',
                    Type: '<string>',
                    data_name: '<string>',
                    data_value: '<string>',
                  },
                ],
              },
              {
                country_name: '<string>',
                taxes: [
                  {
                    Country: '<string>',
                    Type: '<string>',
                    data_name: '<string>',
                    data_value: '<string>',
                  },
                  {
                    Country: '<string>',
                    Type: '<string>',
                    data_name: '<string>',
                    data_value: '<string>',
                  },
                ],
              },
            ],
          ],
        }),
    ),
  getV3TaxRates: oc
    .route({
      method: 'GET',
      path: '/v3/tax/rates',
      tags: ['v3/tax'],
      summary: 'All tax rates',
      description:
        "<p>Get request. This method returns all tax rates configured on your account. Based on your country selection the endpoint will return all taxes for all countries. You can use the 'filter' parameter to narrow results to selected type of tax. Use 'zip' parameter when you have selected the United States.</p>\n<p>We have development an easy to use scheduler so you can call the API to get the rates every hour or day. Please click on the following link to see the <a href=\"https://gist.github.com/gregbird/cd904ff230cdf86253716aa351154edb\">code on Github</a>.</p>\n<p><b>Please note</b> in cases when a US state doesn't have sales tax and when a product is tax exempt for a zip code or for a state the API response will be \"null\"</p>\n<p>To get a response you need to have selected a product code in your Taxrates.io dashboard, please see the Introduction section above for description of the different types of product codes.</p>\n<p>For US sales tax you can filter the tax rate you want for each state or zip code with one of the following: (they are case sensitive)</p>\n<ul>\n  <li>CombinedRate</li>\n  <li>StateRate</li>\n  <li>CountyRate</li>\n  <li>CityRate</li>\n  <li>SpecialRate</li>\n</ul>\n<pre><code class=\"js\">\n  var taxrates_endpoint = 'tax/rates';\n  var taxrates_params = {'domain':'api.taxrates.io'};\n  var taxrates_url = '/api/v3/';\n  if ( localStorage.getItem(\"Taxrates_API_Client_Secret\") ){\n  jQuery.support.cors = true;\n  jQuery.ajax({\n      url: taxrates_url+taxrates_endpoint,\n      type: 'get',\n      method: 'get',\n      dataType: \"json\",\n      data: taxrates_params,\n      beforeSend: function (request) {\n              request.withCredentials = true;\n              request.setRequestHeader(\"Authorization\", \"Apikey \" + localStorage.getItem(\"Taxrates_API_Client_Secret\"));\n      },\n      headers: {\n        \"accept\": \"application/json\"\n      },\n      contentType: 'application/json; charset=utf-8',\n      success: function (data, textStatus, jqXHR) {\n        //Maintain errors inside success because the API may return 200 in general, but different code inside\n          if(data.ErrorCode=='404' || data.ErrorCode=='500'){\n            //Maintain errors here\n            console.log(data.ErrorMessage);\n            return false;\n          }else{\n            var rates = [];\n            var i=0;\n            var taxrates_range = '';\n            jQuery.each(data, function(k, v) {\n                if(v.hasOwnProperty(\"rates\")){\n                    jQuery.each(v.rates, function(m, w) {\n                        rates[i] = [];\n                        //Only showing standard rate type\n                        if( w.Type == \"standard\" ){\n                            rates[i][0] = w.Type;\n                            rates[i][1] = w.data_value;\n                            rates[i][2] = w.product_code;\n                            i++;\n                        }\n                    });\n                }\n            }).fail(function(xhr) {\n                    //Maintain your errors here\n                    return false;\n            });\n            var cursor = jqXHR.getResponseHeader('X-Cursor-Next');\n            if (cursor) {\n              // get next page...\n            }\n            return true;\n  }else{\n    //Not logged into taxrates.io\n    //Maintain your errors here\n    return false;\n  }</code></pre>\n",
      successDescription: 'An array of locations with tax rates',
    })
    .input(
      z.object({
        domain: z
          .string()
          .meta({ examples: ['<string>'] })
          .exactOptional(),
        filter: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
        cursor: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
        Product_code: z
          .string()
          .meta({ examples: ['C012'] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .array(
          z.object({
            id: z
              .string()
              .meta({ examples: ['<integer>'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['<string>'] })
              .exactOptional(),
            rates: z
              .array(
                z.object({
                  data_name: z
                    .string()
                    .meta({ examples: ['<string>'] })
                    .exactOptional(),
                  data_value: z
                    .string()
                    .meta({ examples: ['<string>'] })
                    .exactOptional(),
                  product_code: z
                    .string()
                    .meta({ examples: ['<string>'] })
                    .exactOptional(),
                  type: z
                    .string()
                    .meta({ examples: ['<string>'] })
                    .exactOptional(),
                }),
              )
              .meta({
                examples: [
                  [
                    {
                      data_name: '<string>',
                      data_value: '<string>',
                      product_code: '<string>',
                      type: '<string>',
                    },
                    {
                      data_name: '<string>',
                      data_value: '<string>',
                      product_code: '<string>',
                      type: '<string>',
                    },
                  ],
                ],
              })
              .exactOptional(),
            state: z
              .string()
              .meta({ examples: ['<string>'] })
              .exactOptional(),
            zip: z
              .string()
              .meta({ examples: ['<string>'] })
              .exactOptional(),
          }),
        )
        .meta({
          examples: [
            [
              {
                id: '<integer>',
                name: '<string>',
                rates: [
                  {
                    data_name: '<string>',
                    data_value: '<string>',
                    product_code: '<string>',
                    type: '<string>',
                  },
                  {
                    data_name: '<string>',
                    data_value: '<string>',
                    product_code: '<string>',
                    type: '<string>',
                  },
                ],
                state: '<string>',
                zip: '<string>',
              },
              {
                id: '<integer>',
                name: '<string>',
                rates: [
                  {
                    data_name: '<string>',
                    data_value: '<string>',
                    product_code: '<string>',
                    type: '<string>',
                  },
                  {
                    data_name: '<string>',
                    data_value: '<string>',
                    product_code: '<string>',
                    type: '<string>',
                  },
                ],
                state: '<string>',
                zip: '<string>',
              },
            ],
          ],
        }),
    ),
}
