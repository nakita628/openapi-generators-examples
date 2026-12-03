import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { IpAccessResponseSchema } from '../components'

const t = initTRPC.create()

export const accessSettingsRouter = t.router({
  getAccessSettingsActivity: t.procedure
    .input(v.object({ limit: v.optional(v.pipe(v.number(), v.integer()), 20) }))
    .output(
      v.object({
        result: v.pipe(
          v.array(
            v.object({
              allowed: v.pipe(
                v.boolean(),
                v.description('Indicates if the IP address was granted access to the account.'),
              ),
              auth_method: v.pipe(
                v.string(),
                v.description('The authentication method used when attempting access.'),
              ),
              first_at: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'A Unix timestamp indicating when the first access attempt was made.',
                ),
              ),
              ip: v.pipe(
                v.string(),
                v.description('The IP addressed used during the access attempt.'),
              ),
              last_at: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'A Unix timestamp indicating when the most recent access attempt was made',
                ),
              ),
              location: v.pipe(
                v.string(),
                v.description('The geographic location from which the access attempt originated.'),
              ),
            }),
          ),
          v.description(
            'An array containing the IPs that recently attempted to access your account.',
          ),
        ),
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
      v.pipe(
        v.object({
          ips: v.pipe(
            v.array(
              v.object({
                ip: v.pipe(v.string(), v.description('An IP address that you want to allow.')),
              }),
            ),
            v.description('An array containing the IP(s) you want to allow.'),
          ),
        }),
        v.metadata({
          examples: [
            { ips: [{ ip: '192.168.1.1' }, { ip: '192.*.*.*' }, { ip: '192.168.1.3/32' }] },
          ],
        }),
      ),
    )
    .output(IpAccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccessSettingsWhitelist: t.procedure
    .input(
      v.pipe(
        v.partial(
          v.object({
            ids: v.pipe(
              v.array(v.pipe(v.number(), v.integer())),
              v.description(
                'An array of the IDs of the IP address that you want to remove from your allow list.',
              ),
            ),
          }),
        ),
        v.metadata({ examples: [{ ids: [1, 2, 3] }] }),
      ),
    )
    .output(v.partial(v.object({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccessSettingsWhitelistRuleId: t.procedure
    .input(v.object({ rule_id: v.string() }))
    .output(IpAccessResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccessSettingsWhitelistRuleId: t.procedure
    .input(v.object({ rule_id: v.string() }))
    .output(v.partial(v.object({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
