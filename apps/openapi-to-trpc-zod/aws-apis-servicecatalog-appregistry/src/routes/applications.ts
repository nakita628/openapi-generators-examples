import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        application: z
          .string()
          .regex(
            /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
          )
          .min(1)
          .max(256),
        attributeGroup: z
          .string()
          .regex(
            /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/attribute-groups\/[-.\w]+)/,
          )
          .min(1)
          .max(512),
      }),
    )
    .output(AssociateAttributeGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApplicationsApplicationAttributeGroupsAttributeGroup: t.procedure
    .input(
      z.object({
        application: z
          .string()
          .regex(
            /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
          )
          .min(1)
          .max(256),
        attributeGroup: z
          .string()
          .regex(
            /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/attribute-groups\/[-.\w]+)/,
          )
          .min(1)
          .max(512),
      }),
    )
    .output(DisassociateAttributeGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationResourcesResourceTypeResource: t.procedure
    .input(
      z.object({
        application: z
          .string()
          .regex(
            /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
          )
          .min(1)
          .max(256),
        resourceType: z.enum(['CFN_STACK', 'RESOURCE_TAG_VALUE']),
        resource: z.string().regex(/\S+/).min(1).max(256),
      }),
    )
    .output(GetAssociatedResourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApplicationsApplicationResourcesResourceTypeResource: t.procedure
    .input(
      z.object({
        application: z
          .string()
          .regex(
            /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
          )
          .min(1)
          .max(256),
        resourceType: z.enum(['CFN_STACK', 'RESOURCE_TAG_VALUE']),
        resource: z.string().regex(/\S+/).min(1).max(256),
      }),
    )
    .output(AssociateResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApplicationsApplicationResourcesResourceTypeResource: t.procedure
    .input(
      z.object({
        application: z
          .string()
          .regex(
            /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
          )
          .min(1)
          .max(256),
        resourceType: z.enum(['CFN_STACK', 'RESOURCE_TAG_VALUE']),
        resource: z.string().regex(/\S+/).min(1).max(256),
      }),
    )
    .output(DisassociateResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplications: t.procedure
    .input(
      z.object({
        nextToken: z
          .string()
          .regex(/[A-Za-z0-9+\/=]+/)
          .min(1)
          .max(2024)
          .exactOptional(),
        maxResults: z.int().min(1).max(100).exactOptional(),
      }),
    )
    .output(ListApplicationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplications: t.procedure
    .input(
      z.object({
        name: z
          .string()
          .regex(/[-.\w]+/)
          .min(1)
          .max(256)
          .meta({
            description:
              'The name of the application. The name must be unique in the region in which you are creating the application.',
          }),
        description: z
          .string()
          .max(1024)
          .meta({ description: 'The description of the application.' })
          .exactOptional(),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: 'Key-value pairs you can use to associate with the application.' })
          .exactOptional(),
        clientToken: z
          .string()
          .regex(/[a-zA-Z0-9][a-zA-Z0-9_-]*/)
          .min(1)
          .max(128)
          .meta({
            description:
              'A unique identifier that you provide to ensure idempotency. If you retry a request that completed successfully using the same client token and the same parameters, the retry succeeds without performing any further actions. If you retry a successful request using the same client token, but one or more of the parameters are different, the retry fails.',
          }),
      }),
    )
    .output(CreateApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplication: t.procedure
    .input(
      z.object({
        application: z
          .string()
          .regex(
            /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
          )
          .min(1)
          .max(256),
      }),
    )
    .output(GetApplicationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApplicationsApplication: t.procedure
    .input(
      z.object({
        application: z
          .string()
          .regex(
            /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
          )
          .min(1)
          .max(256),
      }),
    )
    .output(DeleteApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApplicationsApplication: t.procedure
    .input(
      z.object({
        application: z
          .string()
          .regex(
            /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
          )
          .min(1)
          .max(256),
        name: z
          .string()
          .regex(/[-.\w]+/)
          .min(1)
          .max(256)
          .meta({
            description:
              'Deprecated: The new name of the application. The name must be unique in the region in which you are updating the application. Please do not use this field as we have stopped supporting name updates.',
          })
          .exactOptional(),
        description: z
          .string()
          .max(1024)
          .meta({ description: 'The new description of the application.' })
          .exactOptional(),
      }),
    )
    .output(UpdateApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationAttributeGroups: t.procedure
    .input(
      z.object({
        application: z
          .string()
          .regex(
            /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
          )
          .min(1)
          .max(256),
        nextToken: z
          .string()
          .regex(/[A-Za-z0-9+\/=]+/)
          .min(1)
          .max(2024)
          .exactOptional(),
        maxResults: z.int().min(1).max(100).exactOptional(),
      }),
    )
    .output(ListAssociatedAttributeGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationResources: t.procedure
    .input(
      z.object({
        application: z
          .string()
          .regex(
            /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
          )
          .min(1)
          .max(256),
        nextToken: z
          .string()
          .regex(/[A-Za-z0-9+\/=]+/)
          .min(1)
          .max(2024)
          .exactOptional(),
        maxResults: z.int().min(1).max(100).exactOptional(),
      }),
    )
    .output(ListAssociatedResourcesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationAttributeGroupDetails: t.procedure
    .input(
      z.object({
        application: z
          .string()
          .regex(
            /([-.\w]+)|(arn:aws[-a-z]*:servicecatalog:[a-z]{2}(-gov)?-[a-z]+-\d:\d{12}:\/applications\/[-.\w]+)/,
          )
          .min(1)
          .max(256),
        nextToken: z
          .string()
          .regex(/[A-Za-z0-9+\/=]+/)
          .min(1)
          .max(2024)
          .exactOptional(),
        maxResults: z.int().min(1).max(100).exactOptional(),
      }),
    )
    .output(ListAttributeGroupsForApplicationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
