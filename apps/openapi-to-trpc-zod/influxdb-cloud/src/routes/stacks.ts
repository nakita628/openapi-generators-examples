import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StackSchema } from '../components'

const t = initTRPC.create()

export const stacksRouter = t.router({
  getStacks: t.procedure
    .input(
      z.object({
        orgID: z.string(),
        name: z.string().exactOptional(),
        stackID: z.string().exactOptional(),
      }),
    )
    .output(z.object({ stacks: z.array(StackSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStacks: t.procedure
    .input(
      z.object({
        orgID: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        urls: z.array(z.string()).exactOptional(),
      }),
    )
    .output(StackSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStacksStackId: t.procedure
    .input(z.object({ stack_id: z.string() }))
    .output(StackSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteStacksStackId: t.procedure
    .input(z.object({ stack_id: z.string(), orgID: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStacksStackId: t.procedure
    .input(
      z.object({
        stack_id: z.string(),
        name: z.string().nullable().exactOptional(),
        description: z.string().nullable().exactOptional(),
        templateURLs: z.array(z.string()).nullable().exactOptional(),
        additionalResources: z
          .array(
            z.object({
              resourceID: z.string(),
              kind: z.string(),
              templateMetaName: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .output(StackSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStacksStackIdUninstall: t.procedure
    .input(z.object({ stack_id: z.string() }))
    .output(StackSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
