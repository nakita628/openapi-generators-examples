import { os } from '@orpc/server'
import { type } from 'arktype'

export const getSipPhones = os
  .route({
    method: 'GET',
    path: '/sip_phones',
    tags: ['SIP Phone'],
    summary: 'List SIP phones',
    description:
      'Zoom’s Phone System Integration (PSI), also referred as SIP phones, enables an organization to leverage the Zoom client to complete a softphone registration to supported premise based PBX system. End users will have the ability to have softphone functionality within a single client while maintaining a comparable interface to Zoom Phone. Use this API to list SIP phones on an account.<br><br>\n**Prerequisites**:\n* Currently only supported on Cisco and Avaya PBX systems. \n* User must enable SIP Phone Integration by contacting the [Sales](https://zoom.us/contactsales) team.<br> **Scope:** `sip_phone:read:admin`<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br>\n',
    successDescription:
      '**HTTP Status Code:** `200`<br>\nSIP Phones listed successfully.\n\n**Error Code:** `200`<br>\nPermission missing: Enable SIP Phone Integration by contacting a Zoom Admin first.',
  })
  .input(
    type({
      'page_number?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search_key?': type('string'),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_page_token?': type('string'),
    }),
  )
  .output(
    type({
      'next_page_token?': 'string',
      'page_count?': type('number.integer').describe(
        'The number of pages returned for the request made.',
      ),
      'page_number?': type('number.integer').describe('The page number of the current results.'),
      'page_size?': type('number.integer').describe(
        'The number of records returned within a single API call.',
      ),
      'phones?': type(
        type({
          'authorization_name?': type('string').describe(
            'Authorization name of the user  registered for SIP Phone.',
          ),
          'domain?': type('string').describe(
            'The name or IP address of your provider’s SIP domain. (example: CDC.WEB).\n',
          ),
          'id?': type('string').describe('Unique Identifier of the SIP Phone.'),
          'password?': type('string').describe(
            'The password generated for the user in the SIP account.\n',
          ),
          'proxy_server?': type('string').describe(
            'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server, or empty.',
          ),
          'proxy_server2?': type('string').describe(
            'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server, or empty.',
          ),
          'proxy_server3?': type('string').describe(
            'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server, or empty.',
          ),
          'register_server?': type('string').describe(
            'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
          ),
          'register_server2?': type('string').describe(
            'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
          ),
          'register_server3?': type('string').describe(
            'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
          ),
          'registration_expire_time?': type('number.integer').describe(
            'The number of minutes after which the SIP registration of the Zoom client user will expire, and the client will auto register to the SIP server. ',
          ),
          'transport_protocol?': type("'UDP' | 'TCP' | 'TLS' | 'AUTO'").describe(
            'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
          ),
          'transport_protocol2?': type("'UDP' | 'TCP' | 'TLS' | 'AUTO'").describe(
            'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
          ),
          'transport_protocol3?': type("'UDP' | 'TCP' | 'TLS' | 'AUTO'").describe(
            'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
          ),
          'user_email?': type('string.email').describe(
            'The email address of the user to associate with the SIP Phone. Can add [.win, .mac, .android, .ipad, .iphone, .linux, .pc, .mobile, .pad] at the end of the email (ex. user@test.com.mac) to add accounts for different platforms for the same user.',
          ),
          'user_name?': type('string').describe(
            'The phone number associated with the user in the SIP account. ',
          ),
          'voice_mail?': type('string').describe('The number to dial for checking voicemail.'),
        }),
      )
        .array()
        .describe('SIP phones object.'),
      'total_records?': type('number.integer').describe(
        'The total number of all the records available across pages.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSipPhones = os
  .route({
    method: 'POST',
    path: '/sip_phones',
    tags: ['SIP Phone'],
    summary: 'Enable SIP phone',
    description:
      'Zoom’s Phone System Integration (PSI), also referred as SIP phones, enables an organization to leverage the Zoom client to complete a softphone registration to supported premise based PBX system. End users will have the ability to have softphone functionality within a single client while maintaining a comparable interface to Zoom Phone. Use this API to enable a user to use SIP phone.<br><br>\n**Prerequisites**:\n* Currently only supported on Cisco and Avaya PBX systems. \n* The account owner or account admin must first enable SIP Phone Integration by contacting the [Sales](https://zoom.us/contactsales) team.<br> **Scope:** `sip_phone:write:admin`\n<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`\n\n',
    successStatus: 201,
    successDescription: '**HTTP Status Code:** `201`<br>\nSIP Phone Created.\n',
  })
  .input(
    type({
      authorization_name: type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Authorization name of the user  registered for SIP Phone.'),
      domain: type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('The name or IP address of your provider’s SIP domain. (example: CDC.WEB).'),
      password: type('string').describe('The password generated for the user in the SIP account.'),
      proxy_server: type('string').describe(
        'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server.',
      ),
      'proxy_server2?': type('string').describe(
        'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server, or empty.',
      ),
      'proxy_server3?': type('string').describe(
        'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server, or empty.',
      ),
      register_server: type('string').describe(
        'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
      ),
      'register_server2?': type('string').describe(
        'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
      ),
      'register_server3?': type('string').describe(
        'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
      ),
      'registration_expire_time?': type('number.integer >= 1 & number.integer <= 127').describe(
        'The number of minutes after which the SIP registration of the Zoom client user will expire, and the client will auto register to the SIP server.',
      ),
      'transport_protocol?': type("'UDP' | 'TCP' | 'TLS' | 'AUTO'").describe(
        'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
      ),
      'transport_protocol2?': type("'UDP' | 'TCP' | 'TLS' | 'AUTO'").describe(
        'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
      ),
      'transport_protocol3?': type("'UDP' | 'TCP' | 'TLS' | 'AUTO'").describe(
        'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
      ),
      user_email: type('string.email')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          'The email address of the user to associate with the SIP Phone. Can add [.win, .mac, .android, .ipad, .iphone, .linux, .pc, .mobile, .pad] at the end of the email (ex. user@test.com.mac) to add accounts for different platforms for the same user.',
        ),
      user_name: type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('The phone number associated with the user in the SIP account.'),
      voice_mail: type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The number to dial for checking voicemail.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSipPhonesPhoneId = os
  .route({
    method: 'DELETE',
    path: '/sip_phones/{phoneId}',
    tags: ['SIP Phone'],
    summary: 'Delete SIP phone',
    description:
      'Zoom’s Phone System Integration (PSI), also referred as SIP phones, enables an organization to leverage the Zoom client to complete a softphone registration to supported premise based PBX system. End users will have the ability to have softphone functionality within a single client while maintaining a comparable interface to Zoom Phone. Use this API to delete a specific SIP phone on a Zoom account.<br><br>\n**Prerequisites**:\n* Currently only supported on Cisco and Avaya PBX systems. \n* User must enable SIP Phone Integration by contacting the [Sales](https://zoom.us/contactsales) team.<br> **Scope:** `sip_phone:read:admin`\n<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
    successDescription:
      '**Error Code:** `200`<br>Permission missing: Enable SIP Phone Integration by contacting a Zoom Admin first.',
  })
  .input(type({ phoneId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSipPhonesPhoneId = os
  .route({
    method: 'PATCH',
    path: '/sip_phones/{phoneId}',
    tags: ['SIP Phone'],
    summary: 'Update SIP phone',
    description:
      'Zoom’s Phone System Integration (PSI), also referred as SIP phones, enables an organization to leverage the Zoom client to complete a softphone registration to supported premise based PBX system. End users will have the ability to have softphone functionality within a single client while maintaining a comparable interface to Zoom Phone. Use this API to update information of a specific SIP Phone on a Zoom account.<br><br>\n**Prerequisites**:\n* Currently only supported on Cisco and Avaya PBX systems. \n* The account owner or account admin must first enable SIP Phone Integration by contacting the [Sales](https://zoom.us/contactsales) team.<br> **Scope:** `sip_phone:write:admin`\n<br> \n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Light`',
    successDescription:
      '**Error Code:** `200`<br>\nPermission missing: Enable SIP Phone Integration by contacting a Zoom Admin first.\n',
  })
  .input(
    type({
      phoneId: type('string'),
      authorization_name: type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Authorization name of the user  registered for SIP Phone.'),
      domain: type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('The name or IP address of your provider’s SIP domain. (example: CDC.WEB).'),
      password: type('string').describe('The password generated for the user in the SIP account.'),
      proxy_server: type('string').describe(
        'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server.',
      ),
      proxy_server2: type('string').describe(
        'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server.',
      ),
      proxy_server3: type('string').describe(
        'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server.',
      ),
      register_server: type('string').describe(
        'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
      ),
      register_server2: type('string').describe(
        'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
      ),
      register_server3: type('string').describe(
        'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
      ),
      'registration_expire_time?': type('number.integer >= 1 & number.integer <= 127').describe(
        'The number of minutes after which the SIP registration of the Zoom client user will expire, and the client will auto register to the SIP server.',
      ),
      'transport_protocol?': type("'UDP' | 'TCP' | 'TLS' | 'AUTO'").describe(
        'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
      ),
      'transport_protocol2?': type("'UDP' | 'TCP' | 'TLS' | 'AUTO'").describe(
        'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
      ),
      'transport_protocol3?': type("'UDP' | 'TCP' | 'TLS' | 'AUTO'").describe(
        'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
      ),
      user_name: type('string')
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('The phone number associated with the user in the SIP account.'),
      voice_mail: type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The number to dial for checking voicemail.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
