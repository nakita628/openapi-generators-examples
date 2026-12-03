import { os } from '@orpc/server'
import * as z from 'zod'
import { IpAccessResponseSchema } from '../components'

export const getAccessSettingsActivity = os
  .route({
    method: 'GET',
    path: '/access_settings/activity',
    tags: ['IP Access Management'],
    summary: 'Retrieve all recent access attempts',
    description:
      '**This endpoint allows you to retrieve a list of all of the IP addresses that recently attempted to access your account either through the User Interface or the API.**',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(20)
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      result: z
        .array(
          z.object({
            allowed: z
              .boolean()
              .meta({
                description: 'Indicates if the IP address was granted access to the account.',
              }),
            auth_method: z
              .string()
              .meta({ description: 'The authentication method used when attempting access.' }),
            first_at: z
              .int()
              .meta({
                description: 'A Unix timestamp indicating when the first access attempt was made.',
              }),
            ip: z
              .string()
              .meta({ description: 'The IP addressed used during the access attempt.' }),
            last_at: z
              .int()
              .meta({
                description:
                  'A Unix timestamp indicating when the most recent access attempt was made',
              }),
            location: z
              .string()
              .meta({
                description: 'The geographic location from which the access attempt originated.',
              }),
          }),
        )
        .meta({
          description:
            'An array containing the IPs that recently attempted to access your account.',
        }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccessSettingsWhitelist = os
  .route({
    method: 'GET',
    path: '/access_settings/whitelist',
    tags: ['IP Access Management'],
    summary: 'Retrieve a list of currently allowed IPs',
    description:
      '**This endpoint allows you to retrieve a list of IP addresses that are currently allowed to access your account.**\n\nEach IP address returned to you will have `created_at` and `updated_at` dates. Each IP will also be associated with an `id` that can be used to remove the address from your allow list.',
  })
  .output(IpAccessResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccessSettingsWhitelist = os
  .route({
    method: 'POST',
    path: '/access_settings/whitelist',
    tags: ['IP Access Management'],
    summary: 'Add one or more IPs to the allow list',
    description:
      '**This endpoint allows you to add one or more allowed IP addresses.**\n\nTo allow one or more IP addresses, pass them to this endpoint in an array. Once an IP address is added to your allow list, it will be assigned an `id` that can be used to remove the address. You can retrieve the ID associated with an IP using the "Retrieve a list of currently allowed IPs" endpoint.',
    successStatus: 201,
  })
  .input(
    z
      .object({
        ips: z
          .array(
            z.object({
              ip: z.string().meta({ description: 'An IP address that you want to allow.' }),
            }),
          )
          .meta({ description: 'An array containing the IP(s) you want to allow.' }),
      })
      .meta({
        examples: [{ ips: [{ ip: '192.168.1.1' }, { ip: '192.*.*.*' }, { ip: '192.168.1.3/32' }] }],
      }),
  )
  .output(IpAccessResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccessSettingsWhitelist = os
  .route({
    method: 'DELETE',
    path: '/access_settings/whitelist',
    tags: ['IP Access Management'],
    summary: 'Remove one or more IPs from the allow list',
    description:
      '**This endpoint allows you to remove one or more IP addresses from your list of allowed addresses.**\n\nTo remove one or more IP addresses, pass this endpoint an array containing the ID(s) associated with the IP(s) you intend to remove. You can retrieve the IDs associated with your allowed IP addresses using the "Retrieve a list of currently allowed IPs" endpoint.\n\nIt is possible to remove your own IP address, which will block access to your account. You will need to submit a [support ticket](https://sendgrid.com/docs/ui/account-and-settings/support/) if this happens. For this reason, it is important to double check that you are removing only the IPs you intend to remove when using this endpoint.',
    successStatus: 204,
  })
  .input(
    z
      .object({
        ids: z
          .array(z.int())
          .meta({
            description:
              'An array of the IDs of the IP address that you want to remove from your allow list.',
          })
          .exactOptional(),
      })
      .meta({ examples: [{ ids: [1, 2, 3] }] }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccessSettingsWhitelistRuleId = os
  .route({
    method: 'GET',
    path: '/access_settings/whitelist/{rule_id}',
    tags: ['IP Access Management'],
    summary: 'Retrieve a specific allowed IP',
    description:
      '**This endpoint allows you to retreive a specific IP address that has been allowed to access your account.**\n\nYou must include the ID for the specific IP address you want to retrieve in your call. You can retrieve the IDs associated with your allowed IP addresses using the "Retrieve a  list of currently allowed IPs" endpoint.',
  })
  .input(z.object({ rule_id: z.string() }))
  .output(IpAccessResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccessSettingsWhitelistRuleId = os
  .route({
    method: 'DELETE',
    path: '/access_settings/whitelist/{rule_id}',
    tags: ['IP Access Management'],
    summary: 'Remove a specific IP from the allowed list',
    description:
      '**This endpoint allows you to remove a specific IP address from your list of allowed addresses.**\n\nWhen removing a specific IP address from your list, you must include the ID in your call.  You can retrieve the IDs associated with your allowed IP addresses using the "Retrieve a list of currently allowed IPs" endpoint.',
    successStatus: 204,
  })
  .input(z.object({ rule_id: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
