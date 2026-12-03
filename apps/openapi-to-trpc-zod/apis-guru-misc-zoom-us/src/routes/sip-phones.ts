import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const sipPhonesRouter = t.router({
  getSipPhones: t.procedure
    .input(
      z.object({
        page_number: z.int().default(1).exactOptional(),
        search_key: z.string().exactOptional(),
        page_size: z.int().exactOptional(),
        next_page_token: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        next_page_token: z.string().exactOptional(),
        page_count: z
          .int()
          .meta({ description: 'The number of pages returned for the request made.' })
          .exactOptional(),
        page_number: z
          .int()
          .meta({ description: 'The page number of the current results.' })
          .exactOptional(),
        page_size: z
          .int()
          .meta({ description: 'The number of records returned within a single API call.' })
          .exactOptional(),
        phones: z
          .array(
            z.object({
              authorization_name: z
                .string()
                .meta({ description: 'Authorization name of the user  registered for SIP Phone.' })
                .exactOptional(),
              domain: z
                .string()
                .meta({
                  description:
                    'The name or IP address of your provider’s SIP domain. (example: CDC.WEB).\n',
                })
                .exactOptional(),
              id: z
                .string()
                .meta({ description: 'Unique Identifier of the SIP Phone.' })
                .exactOptional(),
              password: z
                .string()
                .meta({ description: 'The password generated for the user in the SIP account.\n' })
                .exactOptional(),
              proxy_server: z
                .string()
                .meta({
                  description:
                    'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server, or empty.',
                })
                .exactOptional(),
              proxy_server2: z
                .string()
                .meta({
                  description:
                    'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server, or empty.',
                })
                .exactOptional(),
              proxy_server3: z
                .string()
                .meta({
                  description:
                    'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server, or empty.',
                })
                .exactOptional(),
              register_server: z
                .string()
                .meta({
                  description:
                    'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
                })
                .exactOptional(),
              register_server2: z
                .string()
                .meta({
                  description:
                    'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
                })
                .exactOptional(),
              register_server3: z
                .string()
                .meta({
                  description:
                    'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
                })
                .exactOptional(),
              registration_expire_time: z
                .int()
                .meta({
                  description:
                    'The number of minutes after which the SIP registration of the Zoom client user will expire, and the client will auto register to the SIP server. ',
                })
                .exactOptional(),
              transport_protocol: z
                .enum(['UDP', 'TCP', 'TLS', 'AUTO'])
                .meta({
                  description:
                    'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
                })
                .exactOptional(),
              transport_protocol2: z
                .enum(['UDP', 'TCP', 'TLS', 'AUTO'])
                .meta({
                  description:
                    'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
                })
                .exactOptional(),
              transport_protocol3: z
                .enum(['UDP', 'TCP', 'TLS', 'AUTO'])
                .meta({
                  description:
                    'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
                })
                .exactOptional(),
              user_email: z
                .email()
                .meta({
                  description:
                    'The email address of the user to associate with the SIP Phone. Can add [.win, .mac, .android, .ipad, .iphone, .linux, .pc, .mobile, .pad] at the end of the email (ex. user@test.com.mac) to add accounts for different platforms for the same user.',
                })
                .exactOptional(),
              user_name: z
                .string()
                .meta({
                  description: 'The phone number associated with the user in the SIP account. ',
                })
                .exactOptional(),
              voice_mail: z
                .string()
                .meta({ description: 'The number to dial for checking voicemail.' })
                .exactOptional(),
            }),
          )
          .meta({ description: 'SIP phones object.' })
          .exactOptional(),
        total_records: z
          .int()
          .meta({ description: 'The total number of all the records available across pages.' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSipPhones: t.procedure
    .input(
      z.object({
        authorization_name: z
          .string()
          .max(64)
          .meta({ description: 'Authorization name of the user  registered for SIP Phone.' }),
        domain: z
          .string()
          .max(64)
          .meta({
            description:
              'The name or IP address of your provider’s SIP domain. (example: CDC.WEB).',
          }),
        password: z
          .string()
          .meta({ description: 'The password generated for the user in the SIP account.' }),
        proxy_server: z
          .string()
          .meta({
            description:
              'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server.',
          }),
        proxy_server2: z
          .string()
          .meta({
            description:
              'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server, or empty.',
          })
          .exactOptional(),
        proxy_server3: z
          .string()
          .meta({
            description:
              'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server, or empty.',
          })
          .exactOptional(),
        register_server: z
          .string()
          .meta({
            description:
              'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
          }),
        register_server2: z
          .string()
          .meta({
            description:
              'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
          })
          .exactOptional(),
        register_server3: z
          .string()
          .meta({
            description:
              'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
          })
          .exactOptional(),
        registration_expire_time: z
          .int()
          .min(1)
          .max(127)
          .default(60)
          .meta({
            description:
              'The number of minutes after which the SIP registration of the Zoom client user will expire, and the client will auto register to the SIP server.',
          })
          .exactOptional(),
        transport_protocol: z
          .enum(['UDP', 'TCP', 'TLS', 'AUTO'])
          .meta({
            description:
              'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
          })
          .exactOptional(),
        transport_protocol2: z
          .enum(['UDP', 'TCP', 'TLS', 'AUTO'])
          .meta({
            description:
              'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
          })
          .exactOptional(),
        transport_protocol3: z
          .enum(['UDP', 'TCP', 'TLS', 'AUTO'])
          .meta({
            description:
              'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
          })
          .exactOptional(),
        user_email: z
          .email()
          .max(64)
          .meta({
            description:
              'The email address of the user to associate with the SIP Phone. Can add [.win, .mac, .android, .ipad, .iphone, .linux, .pc, .mobile, .pad] at the end of the email (ex. user@test.com.mac) to add accounts for different platforms for the same user.',
          }),
        user_name: z
          .string()
          .max(64)
          .meta({ description: 'The phone number associated with the user in the SIP account.' }),
        voice_mail: z
          .string()
          .max(255)
          .meta({ description: 'The number to dial for checking voicemail.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSipPhonesPhoneId: t.procedure
    .input(z.object({ phoneId: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSipPhonesPhoneId: t.procedure
    .input(
      z.object({
        phoneId: z.string(),
        authorization_name: z
          .string()
          .max(64)
          .meta({ description: 'Authorization name of the user  registered for SIP Phone.' }),
        domain: z
          .string()
          .max(64)
          .meta({
            description:
              'The name or IP address of your provider’s SIP domain. (example: CDC.WEB).',
          }),
        password: z
          .string()
          .meta({ description: 'The password generated for the user in the SIP account.' }),
        proxy_server: z
          .string()
          .meta({
            description:
              'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server.',
          }),
        proxy_server2: z
          .string()
          .meta({
            description:
              'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server.',
          }),
        proxy_server3: z
          .string()
          .meta({
            description:
              'IP address of the proxy server for SIP requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address. If you are not using a proxy server, this value can be the same as the Register Server.',
          }),
        register_server: z
          .string()
          .meta({
            description:
              'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
          }),
        register_server2: z
          .string()
          .meta({
            description:
              'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
          }),
        register_server3: z
          .string()
          .meta({
            description:
              'IP address of the server that accepts REGISTER requests. Note that if you are using the UDP transport protocol, the default port is 5060. If you are using UDP with a different port number, that port number must be included with the IP address.',
          }),
        registration_expire_time: z
          .int()
          .min(1)
          .max(127)
          .default(60)
          .meta({
            description:
              'The number of minutes after which the SIP registration of the Zoom client user will expire, and the client will auto register to the SIP server.',
          })
          .exactOptional(),
        transport_protocol: z
          .enum(['UDP', 'TCP', 'TLS', 'AUTO'])
          .meta({
            description:
              'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
          })
          .exactOptional(),
        transport_protocol2: z
          .enum(['UDP', 'TCP', 'TLS', 'AUTO'])
          .meta({
            description:
              'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
          })
          .exactOptional(),
        transport_protocol3: z
          .enum(['UDP', 'TCP', 'TLS', 'AUTO'])
          .meta({
            description:
              'Protocols supported by the SIP provider.<br> The value must be either `UDP`, `TCP`, `TLS`, `AUTO`.',
          })
          .exactOptional(),
        user_name: z
          .string()
          .max(64)
          .meta({ description: 'The phone number associated with the user in the SIP account.' }),
        voice_mail: z
          .string()
          .max(255)
          .meta({ description: 'The number to dial for checking voicemail.' }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
