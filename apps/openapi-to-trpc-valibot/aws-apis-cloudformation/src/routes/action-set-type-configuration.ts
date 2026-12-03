import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionSetTypeConfigurationRouter = t.router({
  getActionSetTypeConfiguration: t.procedure
    .input(
      v.object({
        TypeArn: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /arn:aws[A-Za-z0-9-]{0,64}:cloudformation:[A-Za-z0-9-]{1,64}:([0-9]{12})?:type\/.+/,
            ),
            v.maxCodePoints(1024),
          ),
        ),
        Configuration: v.pipe(
          v.string(),
          v.regex(/[\s\S]+/),
          v.minCodePoints(1),
          v.maxCodePoints(204800),
        ),
        ConfigurationAlias: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9]{1,256}$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
        ),
        TypeName: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}(::MODULE){0,1}/),
            v.minCodePoints(10),
            v.maxCodePoints(204),
          ),
        ),
        Type: v.optional(v.picklist(['RESOURCE', 'MODULE', 'HOOK'])),
        Action: v.literal('SetTypeConfiguration'),
        Version: v.literal('2010-05-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetTypeConfiguration: t.procedure
    .input(
      v.object({ Action: v.literal('SetTypeConfiguration'), Version: v.literal('2010-05-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
