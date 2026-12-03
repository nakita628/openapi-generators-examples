import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ContactAliasSchema, ContactTypeSchema, ListContactsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsListContactsRouter = t.router({
  postXAmzTargetSSMContactsListContacts: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        AliasPrefix: z
          .intersection(
            ContactAliasSchema,
            z
              .any()
              .meta({
                description:
                  "Used to list only contacts who's aliases start with the specified prefix.",
              }),
          )
          .exactOptional(),
        Type: z
          .intersection(
            ContactTypeSchema,
            z
              .any()
              .meta({
                description:
                  'The type of contact. A contact is type <code>PERSONAL</code> and an escalation plan is type <code>ESCALATION</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListContactsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
