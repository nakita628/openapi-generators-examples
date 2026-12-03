import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateWirelessGatewayTaskDefinitionResponseSchema,
  DeleteWirelessGatewayTaskDefinitionResponseSchema,
  GetWirelessGatewayTaskDefinitionResponseSchema,
  ListWirelessGatewayTaskDefinitionsResponseSchema,
  LoRaWANUpdateGatewayTaskCreateSchema,
  TagSchema,
  UpdateDataSourceSchema,
} from '../components'

const t = initTRPC.create()

export const wirelessGatewayTaskDefinitionsRouter = t.router({
  getWirelessGatewayTaskDefinitions: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(250)),
            v.description('The maximum number of results to return in this operation.'),
          ),
          nextToken: v.pipe(v.string(), v.maxCodePoints(4096)),
          taskDefinitionType: v.literal('UPDATE'),
        }),
      ),
    )
    .output(ListWirelessGatewayTaskDefinitionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWirelessGatewayTaskDefinitions: t.procedure
    .input(
      v.object({
        AutoCreateTasks: v.pipe(
          v.boolean(),
          v.description(
            'Whether to automatically create tasks using this task definition for all gateways with the specified current version. If <code>false</code>, the task must me created by calling <code>CreateWirelessGatewayTask</code>.',
          ),
        ),
        Name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
            v.description('The name of the new resource.'),
          ),
        ),
        Update: v.optional(
          v.pipe(
            v.partial(
              v.object({
                UpdateDataSource: v.intersect([
                  UpdateDataSourceSchema,
                  v.pipe(v.any(), v.description('The link to the S3 bucket.')),
                ]),
                UpdateDataRole: v.intersect([
                  UpdateDataSourceSchema,
                  v.pipe(
                    v.any(),
                    v.description('The IAM role used to read data from the S3 bucket.'),
                  ),
                ]),
                LoRaWAN: v.intersect([
                  LoRaWANUpdateGatewayTaskCreateSchema,
                  v.pipe(
                    v.any(),
                    v.description('The properties that relate to the LoRaWAN wireless gateway.'),
                  ),
                ]),
              }),
            ),
            v.description('UpdateWirelessGatewayTaskCreate object.'),
          ),
        ),
        ClientRequestToken: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-zA-Z0-9-_]+$/),
              v.minCodePoints(1),
              v.maxCodePoints(64),
            ),
            v.description(
              'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
            ),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200)),
            v.description(
              'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
            ),
          ),
        ),
      }),
    )
    .output(CreateWirelessGatewayTaskDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWirelessGatewayTaskDefinitionsId: t.procedure
    .input(
      v.object({
        Id: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/),
          v.maxCodePoints(36),
        ),
      }),
    )
    .output(GetWirelessGatewayTaskDefinitionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWirelessGatewayTaskDefinitionsId: t.procedure
    .input(
      v.object({
        Id: v.pipe(
          v.string(),
          v.regex(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/),
          v.maxCodePoints(36),
        ),
      }),
    )
    .output(DeleteWirelessGatewayTaskDefinitionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
