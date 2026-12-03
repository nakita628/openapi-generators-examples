import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateDataIntegrationResponseSchema,
  DeleteDataIntegrationResponseSchema,
  FieldsMapSchema,
  FolderListSchema,
  GetDataIntegrationResponseSchema,
  ListDataIntegrationAssociationsResponseSchema,
  ListDataIntegrationsResponseSchema,
  NonBlankStringSchema,
  ObjectSchema,
  TagValueSchema,
  UpdateDataIntegrationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const dataIntegrationsRouter = t.router({
  getDataIntegrations: t.procedure
    .input(
      z.object({
        nextToken: z.string().regex(/.*/).min(1).max(1000).exactOptional(),
        maxResults: z.int().min(1).max(50).exactOptional(),
      }),
    )
    .output(ListDataIntegrationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataIntegrations: t.procedure
    .input(
      z.object({
        Name: z
          .string()
          .regex(/^[a-zA-Z0-9\/\._\-]+$/)
          .min(1)
          .max(255)
          .meta({ description: 'The name of the DataIntegration.' }),
        Description: z
          .string()
          .regex(/.*/)
          .min(1)
          .max(1000)
          .meta({ description: 'A description of the DataIntegration.' })
          .exactOptional(),
        KmsKey: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(255)
          .meta({ description: 'The KMS key for the DataIntegration.' }),
        SourceURI: z
          .string()
          .regex(
            /^(\w+\:\/\/[\w.-]+[\w\/!@#+=.-]+$)|(\w+\:\/\/[\w.-]+[\w\/!@#+=.-]+[\w\/!@#+=.-]+[\w\/!@#+=.,-]+$)/,
          )
          .min(1)
          .max(1000)
          .meta({ description: 'The URI of the data source.' }),
        ScheduleConfig: z
          .object({
            FirstExecutionFrom: z
              .intersection(
                NonBlankStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The start date for objects to import in the first flow run as an Unix/epoch timestamp in milliseconds or in ISO-8601 format.',
                  }),
              )
              .exactOptional(),
            Object: z
              .intersection(
                ObjectSchema,
                z
                  .any()
                  .meta({ description: 'The name of the object to pull from the data source.' }),
              )
              .exactOptional(),
            ScheduleExpression: z
              .intersection(
                NonBlankStringSchema,
                z
                  .any()
                  .meta({ description: 'How often the data should be pulled from data source.' }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'The name of the data and how often it should be pulled from the source.',
          }),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          })
          .exactOptional(),
        ClientToken: z
          .string()
          .regex(/.*/)
          .min(1)
          .max(2048)
          .meta({
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          })
          .exactOptional(),
        FileConfiguration: z
          .object({
            Folders: z
              .intersection(
                FolderListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Identifiers for the source folders to pull all files from recursively.',
                  }),
              )
              .exactOptional(),
            Filters: z
              .intersection(
                FieldsMapSchema,
                z
                  .any()
                  .meta({
                    description: 'Restrictions for what files should be pulled from the source.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'The configuration for what files should be pulled from the source.',
          })
          .exactOptional(),
        ObjectConfiguration: z
          .record(z.string(), FieldsMapSchema)
          .meta({
            description: 'The configuration for what data should be pulled from the source.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateDataIntegrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataIntegrationsIdentifier: t.procedure
    .input(
      z.object({
        Identifier: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(255),
      }),
    )
    .output(GetDataIntegrationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDataIntegrationsIdentifier: t.procedure
    .input(
      z.object({
        Identifier: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(255),
      }),
    )
    .output(DeleteDataIntegrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDataIntegrationsIdentifier: t.procedure
    .input(
      z.object({
        Identifier: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(255),
        Name: z
          .string()
          .regex(/^[a-zA-Z0-9\/\._\-]+$/)
          .min(1)
          .max(255)
          .meta({ description: 'The name of the DataIntegration.' })
          .exactOptional(),
        Description: z
          .string()
          .regex(/.*/)
          .min(1)
          .max(1000)
          .meta({ description: 'A description of the DataIntegration.' })
          .exactOptional(),
      }),
    )
    .output(UpdateDataIntegrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataIntegrationsIdentifierAssociations: t.procedure
    .input(
      z.object({
        Identifier: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(255),
        nextToken: z.string().regex(/.*/).min(1).max(1000).exactOptional(),
        maxResults: z.int().min(1).max(50).exactOptional(),
      }),
    )
    .output(ListDataIntegrationAssociationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
