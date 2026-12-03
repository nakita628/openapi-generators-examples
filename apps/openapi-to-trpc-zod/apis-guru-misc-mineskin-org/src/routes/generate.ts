import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GenerateOptionsSchema, SkinInfoSchema } from '../components'

const t = initTRPC.create()

export const generateRouter = t.router({
  postGenerateUpload: t.procedure
    .output(
      z.intersection(
        SkinInfoSchema,
        z.object({ duplicate: z.boolean().exactOptional(), nextRequest: z.int().exactOptional() }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGenerateUrl: t.procedure
    .input(z.intersection(GenerateOptionsSchema, z.object({ url: z.string().exactOptional() })))
    .output(
      z.intersection(
        SkinInfoSchema,
        z.object({ duplicate: z.boolean().exactOptional(), nextRequest: z.int().exactOptional() }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGenerateUser: t.procedure
    .input(
      z.intersection(
        GenerateOptionsSchema,
        z.object({ uuid: z.string().min(32).max(36).exactOptional() }),
      ),
    )
    .output(
      z.intersection(
        SkinInfoSchema,
        z.object({ duplicate: z.boolean().exactOptional(), nextRequest: z.int().exactOptional() }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
