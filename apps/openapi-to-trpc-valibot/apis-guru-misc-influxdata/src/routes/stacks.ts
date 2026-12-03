import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StackSchema } from '../components'

const t = initTRPC.create()

export const stacksRouter = t.router({
  getStacks: t.procedure
    .input(
      v.object({
        orgID: v.string(),
        name: v.optional(v.string()),
        stackID: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ stacks: v.array(StackSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStacks: t.procedure
    .input(
      v.partial(
        v.object({
          description: v.string(),
          name: v.string(),
          orgID: v.string(),
          urls: v.array(v.string()),
        }),
      ),
    )
    .output(StackSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStacksStackId: t.procedure
    .input(v.object({ stack_id: v.string() }))
    .output(StackSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStacksStackId: t.procedure
    .input(v.object({ stack_id: v.string(), orgID: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStacksStackId: t.procedure
    .input(
      v.object({
        stack_id: v.string(),
        additionalResources: v.optional(
          v.array(
            v.object({
              kind: v.string(),
              resourceID: v.string(),
              templateMetaName: v.optional(v.string()),
            }),
          ),
        ),
        description: v.optional(v.nullable(v.string())),
        name: v.optional(v.nullable(v.string())),
        templateURLs: v.optional(v.nullable(v.array(v.string()))),
      }),
    )
    .output(StackSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStacksStackIdUninstall: t.procedure
    .input(v.object({ stack_id: v.string() }))
    .output(StackSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
