import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateContactPropertyOptionsSchema,
  CreateContactPropertyResponseSuccessSchema,
  GetContactPropertyResponseSuccessSchema,
  ListContactPropertiesResponseSuccessSchema,
  RemoveContactPropertyResponseSuccessSchema,
  UpdateContactPropertyResponseSuccessSchema,
} from '../components'

const t = initTRPC.create()

export const contactPropertiesRouter = t.router({
  getContactProperties: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          after: v.string(),
          before: v.string(),
        }),
      ),
    )
    .output(ListContactPropertiesResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactProperties: t.procedure
    .input(CreateContactPropertyOptionsSchema)
    .output(CreateContactPropertyResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactPropertiesId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(GetContactPropertyResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactPropertiesId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(RemoveContactPropertyResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchContactPropertiesId: t.procedure
    .input(
      v.object({
        id: v.string(),
        fallback_value: v.optional(
          v.pipe(
            v.union([v.string(), v.number()]),
            v.description(
              'The default value to use when the property is not set for a contact. Must match the type of the property.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateContactPropertyResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
