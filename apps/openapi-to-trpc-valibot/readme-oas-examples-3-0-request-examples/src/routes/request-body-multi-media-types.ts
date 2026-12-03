import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const requestBodyMultiMediaTypesRouter = t.router({
  postRequestBodyMultiMediaTypes: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
