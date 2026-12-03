import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateAttributeGroupResponseSchema,
  DeleteAttributeGroupResponseSchema,
  GetAttributeGroupResponseSchema,
  ListAttributeGroupsResponseSchema,
  TagValueSchema,
  UpdateAttributeGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const attributeGroupsRouter = t.router({
  getAttributeGroups: t.procedure
    .input(
      v.partial(
        v.object({
          nextToken: v.pipe(
            v.string(),
            v.regex(/[A-Za-z0-9+\/=]+/),
            v.minCodePoints(1),
            v.maxCodePoints(2024),
          ),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
        }),
      ),
    )
    .output(ListAttributeGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAttributeGroups: t.procedure
    .input(
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.regex(/[-.\w]+/), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description('The name of the attribute group.'),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1024)),
            v.description('The description of the attribute group that the user provides.'),
          ),
        ),
        attributes: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/),
            v.minCodePoints(1),
            v.maxCodePoints(8000),
          ),
          v.description(
            'A JSON string in the form of nested key-value pairs that represent the attributes in the group and describes an application and its components.',
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description('Key-value pairs you can use to associate with the attribute group.'),
          ),
        ),
        clientToken: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[a-zA-Z0-9][a-zA-Z0-9_-]*/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
          v.description(
            'A unique identifier that you provide to ensure idempotency. If you retry a request that completed successfully using the same client token and the same parameters, the retry succeeds without performing any further actions. If you retry a successful request using the same client token, but one or more of the parameters are different, the retry fails.',
          ),
        ),
      }),
    )
    .output(CreateAttributeGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAttributeGroupsAttributeGroup: t.procedure
    .input(
      v.object({
        attributeGroup: v.pipe(
          v.string(),
          v.regex(
            /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/attribute-groups\/[-.\w]+)/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
      }),
    )
    .output(GetAttributeGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAttributeGroupsAttributeGroup: t.procedure
    .input(
      v.object({
        attributeGroup: v.pipe(
          v.string(),
          v.regex(
            /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/attribute-groups\/[-.\w]+)/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
      }),
    )
    .output(DeleteAttributeGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAttributeGroupsAttributeGroup: t.procedure
    .input(
      v.object({
        attributeGroup: v.pipe(
          v.string(),
          v.regex(
            /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/attribute-groups\/[-.\w]+)/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[-.\w]+/), v.minCodePoints(1), v.maxCodePoints(256)),
            v.description(
              'Deprecated: The new name of the attribute group. The name must be unique in the region in which you are updating the attribute group. Please do not use this field as we have stopped supporting name updates.',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1024)),
            v.description('The description of the attribute group that the user provides.'),
          ),
        ),
        attributes: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/),
              v.minCodePoints(1),
              v.maxCodePoints(8000),
            ),
            v.description(
              'A JSON string in the form of nested key-value pairs that represent the attributes in the group and describes an application and its components.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateAttributeGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
