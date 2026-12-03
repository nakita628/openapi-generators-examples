import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          nextToken: v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(1000)),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
        }),
      ),
    )
    .output(ListDataIntegrationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataIntegrations: t.procedure
    .input(
      v.object({
        Name: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9\/\._\-]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
          v.description('The name of the DataIntegration.'),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(1000)),
            v.description('A description of the DataIntegration.'),
          ),
        ),
        KmsKey: v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The KMS key for the DataIntegration.'),
        ),
        SourceURI: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(\w+\:\/\/[\w.-]+[\w\/!@#+=.-]+$)|(\w+\:\/\/[\w.-]+[\w\/!@#+=.-]+[\w\/!@#+=.-]+[\w\/!@#+=.,-]+$)/,
            ),
            v.minCodePoints(1),
            v.maxCodePoints(1000),
          ),
          v.description('The URI of the data source.'),
        ),
        ScheduleConfig: v.pipe(
          v.partial(
            v.object({
              FirstExecutionFrom: v.intersect([
                NonBlankStringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The start date for objects to import in the first flow run as an Unix/epoch timestamp in milliseconds or in ISO-8601 format.',
                  ),
                ),
              ]),
              Object: v.intersect([
                ObjectSchema,
                v.pipe(
                  v.any(),
                  v.description('The name of the object to pull from the data source.'),
                ),
              ]),
              ScheduleExpression: v.intersect([
                NonBlankStringSchema,
                v.pipe(
                  v.any(),
                  v.description('How often the data should be pulled from data source.'),
                ),
              ]),
            }),
          ),
          v.description('The name of the data and how often it should be pulled from the source.'),
        ),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
            ),
          ),
        ),
        ClientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(2048)),
            v.description(
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
            ),
          ),
        ),
        FileConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Folders: v.intersect([
                  FolderListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Identifiers for the source folders to pull all files from recursively.',
                    ),
                  ),
                ]),
                Filters: v.intersect([
                  FieldsMapSchema,
                  v.pipe(
                    v.any(),
                    v.description('Restrictions for what files should be pulled from the source.'),
                  ),
                ]),
              }),
            ),
            v.description('The configuration for what files should be pulled from the source.'),
          ),
        ),
        ObjectConfiguration: v.optional(
          v.pipe(
            v.record(v.string(), FieldsMapSchema),
            v.description('The configuration for what data should be pulled from the source.'),
          ),
        ),
      }),
    )
    .output(CreateDataIntegrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataIntegrationsIdentifier: t.procedure
    .input(
      v.object({
        Identifier: v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(255)),
      }),
    )
    .output(GetDataIntegrationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDataIntegrationsIdentifier: t.procedure
    .input(
      v.object({
        Identifier: v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(255)),
      }),
    )
    .output(DeleteDataIntegrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDataIntegrationsIdentifier: t.procedure
    .input(
      v.object({
        Identifier: v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(255)),
        Name: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-zA-Z0-9\/\._\-]+$/),
              v.minCodePoints(1),
              v.maxCodePoints(255),
            ),
            v.description('The name of the DataIntegration.'),
          ),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(1000)),
            v.description('A description of the DataIntegration.'),
          ),
        ),
      }),
    )
    .output(UpdateDataIntegrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDataIntegrationsIdentifierAssociations: t.procedure
    .input(
      v.object({
        Identifier: v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(255)),
        nextToken: v.optional(
          v.pipe(v.string(), v.regex(/.*/), v.minCodePoints(1), v.maxCodePoints(1000)),
        ),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50))),
      }),
    )
    .output(ListDataIntegrationAssociationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
