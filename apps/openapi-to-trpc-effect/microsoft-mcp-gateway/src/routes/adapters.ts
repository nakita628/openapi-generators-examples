import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AdapterSchema } from '../components'

const t = initTRPC.create()

export const adaptersRouter = t.router({
  getAdapters: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(AdapterSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdapters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          imageName: Schema.String,
          imageVersion: Schema.String,
          description: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdapterSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdaptersName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .output(Schema.toStandardSchemaV1(AdapterSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdaptersName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          id: Schema.optionalKey(Schema.String),
          imageName: Schema.optionalKey(Schema.String),
          imageVersion: Schema.optionalKey(Schema.String),
          environmentVariables: Schema.optionalKey(Schema.Struct({})),
          replicaCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          protocol: Schema.optionalKey(Schema.String),
          connectionType: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          createdBy: Schema.optionalKey(Schema.String),
          createdAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          lastUpdatedAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdapterSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdaptersName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdaptersNameStatus: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          readyReplicas: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          updatedReplicas: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          availableReplicas: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          image: Schema.optionalKey(Schema.String),
          replicaStatus: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdaptersNameLogs: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdaptersNameMcp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          jsonrpc: Schema.Literal('2.0'),
          id: Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String]),
          method: Schema.String.annotate({ jsonSchemaExamples: ['server/discover'] }),
          params: Schema.Struct({
            _meta: Schema.Struct({
              'io.modelcontextprotocol/protocolVersion': Schema.Literal('2026-07-28'),
              'io.modelcontextprotocol/clientCapabilities': Schema.Struct({}),
              'io.modelcontextprotocol/clientInfo': Schema.optionalKey(
                Schema.Struct({}).annotate({
                  description:
                    'Optional self-reported implementation metadata, not authenticated identity.',
                }),
              ),
            }),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
