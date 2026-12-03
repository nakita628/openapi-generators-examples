import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { IpAccessResponseSchema } from '../components'

const t = initTRPC.create()

export const accessSettingsRouter = t.router({
  getAccessSettingsActivity: t.procedure
    .input(z.object({ limit: z.int().default(20).exactOptional() }))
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
                  description:
                    'A Unix timestamp indicating when the first access attempt was made.',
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccessSettingsWhitelist: t.procedure.output(IpAccessResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAccessSettingsWhitelist: t.procedure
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
          examples: [
            { ips: [{ ip: '192.168.1.1' }, { ip: '192.*.*.*' }, { ip: '192.168.1.3/32' }] },
          ],
        }),
    )
    .output(IpAccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccessSettingsWhitelist: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccessSettingsWhitelistRuleId: t.procedure
    .input(z.object({ rule_id: z.string() }))
    .output(IpAccessResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccessSettingsWhitelistRuleId: t.procedure
    .input(z.object({ rule_id: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
