import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ContactAliasSchema, ContactTypeSchema, ListContactsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsListContactsRouter = t.router({
  postXAmzTargetSSMContactsListContacts: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          AliasPrefix: v.intersect([
            ContactAliasSchema,
            v.pipe(
              v.any(),
              v.description(
                "Used to list only contacts who's aliases start with the specified prefix.",
              ),
            ),
          ]),
          Type: v.intersect([
            ContactTypeSchema,
            v.pipe(
              v.any(),
              v.description(
                'The type of contact. A contact is type <code>PERSONAL</code> and an escalation plan is type <code>ESCALATION</code>.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListContactsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
