import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const inventoriesRouter = t.router({
  getInventoriesInfo: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('queueInformation').annotate({
            description: 'The id of the action',
          }),
          data: Schema.Struct({
            queueMaxSize: Schema.Number.check(Schema.isInt()).annotate({
              jsonSchemaExamples: [50],
            }),
            queueSaturated: Schema.Boolean.annotate({
              description: 'Is the inventory queue full',
              jsonSchemaExamples: [false],
            }),
          }).annotate({ description: 'Information about the service' }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInventoriesUpload: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('uploadInventory').annotate({
            description: 'The id of the action',
          }),
          data: Schema.String.annotate({
            jsonSchemaExamples: [
              "Inventory 'file.xml' for Node 'c1bab9fc-bcf6-4d59-a397-84c8e2fc06c0' added to processing queue.",
            ],
          }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInventoriesWatcherRestart: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('fileWatcherRestart').annotate({
            description: 'The id of the action',
          }),
          data: Schema.String.annotate({
            jsonSchemaExamples: ['Incoming inventory watcher restarted'],
          }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInventoriesWatcherStart: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('fileWatcherStart').annotate({
            description: 'The id of the action',
          }),
          data: Schema.String.annotate({
            jsonSchemaExamples: ['Incoming inventory watcher started'],
          }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInventoriesWatcherStop: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('fileWatcherStop').annotate({
            description: 'The id of the action',
          }),
          data: Schema.String.annotate({
            jsonSchemaExamples: ['Incoming inventory watcher stopped'],
          }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
