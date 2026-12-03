import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        limit: z.int().min(1).max(100).exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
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
    .input(z.object({ id: z.string() }))
    .output(GetContactPropertyResponseSuccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactPropertiesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(RemoveContactPropertyResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchContactPropertiesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        fallback_value: z
          .xor([z.string(), z.number()])
          .meta({
            description:
              'The default value to use when the property is not set for a contact. Must match the type of the property.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateContactPropertyResponseSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
