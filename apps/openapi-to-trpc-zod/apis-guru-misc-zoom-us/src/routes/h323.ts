import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const h323Router = t.router({
  getH323Devices: t.procedure
    .input(
      z.object({
        page_size: z.int().max(300).default(30).exactOptional(),
        page_number: z.int().default(1).exactOptional(),
        next_page_token: z.string().exactOptional(),
      }),
    )
    .output(
      z
        .intersection(
          z
            .object({
              next_page_token: z
                .string()
                .meta({
                  description:
                    'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
                })
                .exactOptional(),
              page_count: z
                .int()
                .meta({ description: 'The number of pages returned for the request made.' })
                .exactOptional(),
              page_number: z
                .int()
                .default(1)
                .meta({
                  description:
                    '**Deprecated**: This field has been deprecated. Please use the "next_page_token" field for pagination instead of this field.\n\nThe page number of the current results.',
                })
                .exactOptional(),
              page_size: z
                .int()
                .max(300)
                .default(30)
                .meta({ description: 'The number of records returned with a single API call.' })
                .exactOptional(),
              total_records: z
                .int()
                .meta({
                  description: 'The total number of all the records available across pages.',
                })
                .exactOptional(),
            })
            .meta({ description: 'Pagination Object.' }),
          z.object({
            devices: z
              .array(
                z.intersection(
                  z.object({ id: z.string().meta({ description: 'Device ID.' }).exactOptional() }),
                  z
                    .object({
                      encryption: z
                        .enum(['auto', 'yes', 'no'])
                        .meta({
                          description:
                            'Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.',
                        }),
                      ip: z.string().meta({ description: 'Device IP.' }),
                      name: z.string().max(64).meta({ description: 'Device name.' }),
                      protocol: z
                        .enum(['H.323', 'SIP'])
                        .meta({
                          description: 'Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.',
                        }),
                    })
                    .meta({ description: 'The H.323/SIP device object.' }),
                ),
              )
              .meta({ description: 'List of H.323/SIP Device objects.' })
              .exactOptional(),
          }),
        )
        .meta({ description: 'List of H.323/SIP Devices.' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postH323Devices: t.procedure
    .input(
      z
        .object({
          encryption: z
            .enum(['auto', 'yes', 'no'])
            .meta({
              description: 'Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.',
            }),
          ip: z.string().meta({ description: 'Device IP.' }),
          name: z.string().max(64).meta({ description: 'Device name.' }),
          protocol: z
            .enum(['H.323', 'SIP'])
            .meta({ description: 'Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.' }),
        })
        .meta({ description: 'The H.323/SIP device object.' }),
    )
    .output(
      z.intersection(
        z.object({ id: z.string().meta({ description: 'Device ID.' }).exactOptional() }),
        z
          .object({
            encryption: z
              .enum(['auto', 'yes', 'no'])
              .meta({
                description: 'Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.',
              }),
            ip: z.string().meta({ description: 'Device IP.' }),
            name: z.string().max(64).meta({ description: 'Device name.' }),
            protocol: z
              .enum(['H.323', 'SIP'])
              .meta({ description: 'Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.' }),
          })
          .meta({ description: 'The H.323/SIP device object.' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteH323DevicesDeviceId: t.procedure.input(z.object({ deviceId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchH323DevicesDeviceId: t.procedure
    .input(
      z.object({
        deviceId: z.string(),
        encryption: z
          .enum(['auto', 'yes', 'no'])
          .meta({
            description: 'Device encryption:<br>`auto` - auto.<br>`yes` - yes.<br>`no` - no.',
          }),
        ip: z.string().meta({ description: 'Device IP.' }),
        name: z.string().max(64).meta({ description: 'Device name.' }),
        protocol: z
          .enum(['H.323', 'SIP'])
          .meta({ description: 'Device protocol:<br>`H.323` - H.323.<br>`SIP` - SIP.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
