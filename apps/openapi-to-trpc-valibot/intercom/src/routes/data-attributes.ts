import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateDataAttributeRequestSchema,
  DataAttributeListSchema,
  DataAttributeSchema,
} from '../components'

const t = initTRPC.create()

export const dataAttributesRouter = t.router({
  getDataAttributes: t.procedure
    .input(
      v.partial(
        v.object({ model: v.picklist(['contact', 'company']), include_archived: v.boolean() }),
      ),
    )
    .output(DataAttributeListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataAttributes: t.procedure
    .input(CreateDataAttributeRequestSchema)
    .output(DataAttributeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataAttributesDataAttributeId: t.procedure
    .input(
      v.object({
        data_attribute_id: v.pipe(v.number(), v.integer()),
        archived: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the attribute is to be archived or not.'),
            v.metadata({ examples: [false] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('The readable description you see in the UI for the attribute.'),
            v.metadata({ examples: ['My Data Attribute Description'] }),
          ),
        ),
        messenger_writable: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Can this attribute be updated by the Messenger'),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    )
    .output(DataAttributeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
