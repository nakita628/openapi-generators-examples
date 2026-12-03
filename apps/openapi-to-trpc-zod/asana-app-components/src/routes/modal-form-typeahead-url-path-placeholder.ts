import { initTRPC, TRPCError } from '@trpc/server'
import { TypeaheadListRequestSchema, TypeaheadListResponseSchema } from '../components'

const t = initTRPC.create()

export const modalFormTypeaheadUrlPathPlaceholderRouter = t.router({
  getModalFormTypeaheadUrlPathPlaceholder: t.procedure
    .input(TypeaheadListRequestSchema)
    .output(TypeaheadListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
