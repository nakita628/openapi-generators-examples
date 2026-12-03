import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AssociateAttributeGroupResponseSchema,
  AssociateResourceResponseSchema,
  CreateApplicationResponseSchema,
  DeleteApplicationResponseSchema,
  DisassociateAttributeGroupResponseSchema,
  DisassociateResourceResponseSchema,
  GetApplicationResponseSchema,
  GetAssociatedResourceResponseSchema,
  ListApplicationsResponseSchema,
  ListAssociatedAttributeGroupsResponseSchema,
  ListAssociatedResourcesResponseSchema,
  ListAttributeGroupsForApplicationResponseSchema,
  TagValueSchema,
  UpdateApplicationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const applicationsRouter = t.router({
  putApplicationsApplicationAttributeGroupsAttributeGroup: t.procedure
    .input(
      v.object({
        application: v.pipe(
          v.string(),
          v.regex(
            /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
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
    .output(AssociateAttributeGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApplicationsApplicationAttributeGroupsAttributeGroup: t.procedure
    .input(
      v.object({
        application: v.pipe(
          v.string(),
          v.regex(
            /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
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
    .output(DisassociateAttributeGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationResourcesResourceTypeResource: t.procedure
    .input(
      v.object({
        application: v.pipe(
          v.string(),
          v.regex(
            /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
        resourceType: v.picklist(['CFN_STACK', 'RESOURCE_TAG_VALUE']),
        resource: v.pipe(v.string(), v.regex(/\S+/), v.minCodePoints(1), v.maxCodePoints(256)),
      }),
    )
    .output(GetAssociatedResourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApplicationsApplicationResourcesResourceTypeResource: t.procedure
    .input(
      v.object({
        application: v.pipe(
          v.string(),
          v.regex(
            /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
        resourceType: v.picklist(['CFN_STACK', 'RESOURCE_TAG_VALUE']),
        resource: v.pipe(v.string(), v.regex(/\S+/), v.minCodePoints(1), v.maxCodePoints(256)),
      }),
    )
    .output(AssociateResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApplicationsApplicationResourcesResourceTypeResource: t.procedure
    .input(
      v.object({
        application: v.pipe(
          v.string(),
          v.regex(
            /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
        resourceType: v.picklist(['CFN_STACK', 'RESOURCE_TAG_VALUE']),
        resource: v.pipe(v.string(), v.regex(/\S+/), v.minCodePoints(1), v.maxCodePoints(256)),
      }),
    )
    .output(DisassociateResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplications: t.procedure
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
    .output(ListApplicationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplications: t.procedure
    .input(
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.regex(/[-.\w]+/), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description(
            'The name of the application. The name must be unique in the region in which you are creating the application.',
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1024)),
            v.description('The description of the application.'),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description('Key-value pairs you can use to associate with the application.'),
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
    .output(CreateApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplication: t.procedure
    .input(
      v.object({
        application: v.pipe(
          v.string(),
          v.regex(
            /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
      }),
    )
    .output(GetApplicationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApplicationsApplication: t.procedure
    .input(
      v.object({
        application: v.pipe(
          v.string(),
          v.regex(
            /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
      }),
    )
    .output(DeleteApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApplicationsApplication: t.procedure
    .input(
      v.object({
        application: v.pipe(
          v.string(),
          v.regex(
            /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[-.\w]+/), v.minCodePoints(1), v.maxCodePoints(256)),
            v.description(
              'Deprecated: The new name of the application. The name must be unique in the region in which you are updating the application. Please do not use this field as we have stopped supporting name updates.',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1024)),
            v.description('The new description of the application.'),
          ),
        ),
      }),
    )
    .output(UpdateApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationAttributeGroups: t.procedure
    .input(
      v.object({
        application: v.pipe(
          v.string(),
          v.regex(
            /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
        nextToken: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[A-Za-z0-9+\/=]+/),
            v.minCodePoints(1),
            v.maxCodePoints(2024),
          ),
        ),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
      }),
    )
    .output(ListAssociatedAttributeGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationResources: t.procedure
    .input(
      v.object({
        application: v.pipe(
          v.string(),
          v.regex(
            /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
        nextToken: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[A-Za-z0-9+\/=]+/),
            v.minCodePoints(1),
            v.maxCodePoints(2024),
          ),
        ),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
      }),
    )
    .output(ListAssociatedResourcesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationAttributeGroupDetails: t.procedure
    .input(
      v.object({
        application: v.pipe(
          v.string(),
          v.regex(
            /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
        nextToken: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[A-Za-z0-9+\/=]+/),
            v.minCodePoints(1),
            v.maxCodePoints(2024),
          ),
        ),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
      }),
    )
    .output(ListAttributeGroupsForApplicationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
