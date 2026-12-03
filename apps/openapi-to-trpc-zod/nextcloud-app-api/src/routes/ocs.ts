import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ExAppConfigSchema,
  ExAppConfigValueSchema,
  ExAppPreferenceSchema,
  FileActionSchema,
  InitialStateSchema,
  NotificationSchema,
  OCSMetaSchema,
  OccCommandSchema,
  ScriptSchema,
  StyleSchema,
  TalkBotSchema,
  TaskProcessingProviderSchema,
  TopMenuSchema,
} from '../components'

const t = initTRPC.create()

export const ocsRouter = t.router({
  postOcsV2PhpAppsAppApiApiV1Log: t.procedure
    .input(
      z.object({
        level: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'Log level (0 - debug, 1 - info, 2 - warning, 3 - error, 4 - fatal)',
          }),
        message: z.string().meta({ description: 'Message to log' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsAppApiApiV1Users: t.procedure
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(z.string()) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsAppApiAppsStatusAppId: t.procedure
    .input(
      z.object({
        appId: z.string(),
        progress: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Initialization progress in percent (0-100)' }),
        error: z
          .string()
          .default('')
          .meta({ description: 'Error message in case the initialization failed' })
          .exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsAppApiExAppStatus: t.procedure
    .input(
      z.object({
        progress: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Initialization progress in percent (0-100)' }),
        error: z
          .string()
          .default('')
          .meta({ description: 'Error message in case the initialization failed' })
          .exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsAppApiExAppState: t.procedure
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsAppApiApiV1InfoNextcloudUrlAbsolute: t.procedure
    .input(z.object({ url: z.string() }))
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.object({ absolute_url: z.string() }) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsAppApiApiV1ExAppConfig: t.procedure
    .input(
      z.object({
        configKey: z.string().meta({ description: 'Configuration key' }),
        configValue: z.object({}).meta({ description: 'Configuration value' }),
        sensitive: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .default(null)
          .meta({
            description:
              'Whether the value is sensitive and should be stored encrypted (1) or not (0)',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ExAppConfigSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsAppApiApiV1ExAppConfig: t.procedure
    .input(z.object({ 'configKeys[]': z.array(z.string()) }))
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsAppApiApiV1ExAppConfigGetValues: t.procedure
    .input(
      z.object({
        configKeys: z.array(z.string()).meta({ description: 'Configuration keys to retrieve' }),
      }),
    )
    .output(
      z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(ExAppConfigValueSchema) }) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsAppApiApiV1ExAppPreference: t.procedure
    .input(
      z.object({
        configKey: z.string().meta({ description: 'Preference key' }),
        configValue: z.object({}).meta({ description: 'Preference value' }),
        sensitive: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .default(null)
          .meta({
            description:
              'Whether the value is sensitive and should be stored encrypted (1) or not (0)',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ExAppPreferenceSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsAppApiApiV1ExAppPreference: t.procedure
    .input(z.object({ 'configKeys[]': z.array(z.string()) }))
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsAppApiApiV1ExAppPreferenceGetValues: t.procedure
    .input(
      z.object({
        configKeys: z.array(z.string()).meta({ description: 'Preference keys to retrieve' }),
      }),
    )
    .output(
      z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(ExAppConfigValueSchema) }) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsAppApiApiV1Notification: t.procedure
    .input(
      z.object({
        params: z.record(z.string(), z.object({})).meta({ description: 'Notification parameters' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: NotificationSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsAppApiApiV1OccCommand: t.procedure
    .input(z.object({ name: z.string() }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: OccCommandSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsAppApiApiV1OccCommand: t.procedure
    .input(
      z.object({
        name: z.string().meta({ description: 'Name of the command' }),
        description: z.string().meta({ description: 'Description of the command' }),
        execute_handler: z
          .string()
          .meta({ description: 'Handler route called when the command is executed' }),
        hidden: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .meta({
            description: 'Whether the command is hidden from the command list (1) or not (0)',
          })
          .exactOptional(),
        arguments: z
          .array(z.object({}))
          .default([])
          .meta({ description: 'Command argument definitions' })
          .exactOptional(),
        options: z
          .array(z.object({}))
          .default([])
          .meta({ description: 'Command option definitions' })
          .exactOptional(),
        usages: z
          .array(z.object({}))
          .default([])
          .meta({ description: 'Example usages of the command' })
          .exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsAppApiApiV1OccCommand: t.procedure
    .input(z.object({ name: z.string() }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsAppApiApiV1TalkBot: t.procedure
    .input(
      z.object({
        name: z.string().meta({ description: 'Bot display name' }),
        route: z.string().meta({ description: 'ExApp route that receives bot messages' }),
        description: z.string().meta({ description: 'Description of the bot' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: TalkBotSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsAppApiApiV1TalkBot: t.procedure
    .input(z.object({ route: z.string() }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.boolean() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsAppApiApiV1TalkProxyAppIdRoute: t.procedure
    .input(z.object({ appId: z.string(), route: z.string().regex(/^.+$/) }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsAppApiApiV1UiFilesActionsMenu: t.procedure
    .input(z.object({ name: z.string() }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: FileActionSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsAppApiApiV1UiFilesActionsMenu: t.procedure
    .input(
      z.object({
        name: z.string().meta({ description: 'Unique name of the action' }),
        displayName: z.string().meta({ description: 'Human-readable display name' }),
        actionHandler: z
          .string()
          .meta({ description: 'Handler route called when the action is triggered' }),
        icon: z
          .string()
          .default('')
          .meta({ description: 'Icon to display next to the action' })
          .exactOptional(),
        mime: z
          .string()
          .default('file')
          .meta({ description: 'Mimetype the action applies to' })
          .exactOptional(),
        permissions: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(31n)
          .meta({ description: 'Required permissions on the file' })
          .exactOptional(),
        order: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .meta({ description: 'Ordering of the action in the menu' })
          .exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsAppApiApiV1UiFilesActionsMenu: t.procedure
    .input(z.object({ name: z.string() }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsAppApiApiV2UiFilesActionsMenu: t.procedure
    .input(
      z.object({
        name: z.string().meta({ description: 'Unique name of the action' }),
        displayName: z.string().meta({ description: 'Human-readable display name' }),
        actionHandler: z
          .string()
          .meta({ description: 'Handler route called when the action is triggered' }),
        icon: z
          .string()
          .default('')
          .meta({ description: 'Icon to display next to the action' })
          .exactOptional(),
        mime: z
          .string()
          .default('file')
          .meta({ description: 'Mimetype the action applies to' })
          .exactOptional(),
        permissions: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(31n)
          .meta({ description: 'Required permissions on the file' })
          .exactOptional(),
        order: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .meta({ description: 'Ordering of the action in the menu' })
          .exactOptional(),
        defaultAction: z
          .string()
          .default('')
          .meta({
            description: "Whether this is the default action: one of '', 'default' or 'hidden'",
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsAppApiApiV1UiTopMenu: t.procedure
    .input(z.object({ name: z.string() }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: TopMenuSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsAppApiApiV1UiTopMenu: t.procedure
    .input(
      z.object({
        name: z.string().meta({ description: 'Unique name of the menu entry' }),
        displayName: z.string().meta({ description: 'Human-readable display name' }),
        icon: z
          .string()
          .default('')
          .meta({ description: 'Icon to display for the menu entry' })
          .exactOptional(),
        adminRequired: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .meta({
            description: 'Whether the entry is only visible to admins (1) or to everyone (0)',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsAppApiApiV1UiTopMenu: t.procedure
    .input(z.object({ name: z.string() }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsAppApiApiV1UiInitialState: t.procedure
    .input(z.object({ type: z.string(), name: z.string(), key: z.string() }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: InitialStateSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsAppApiApiV1UiInitialState: t.procedure
    .input(
      z.object({
        type: z.string().meta({ description: 'Page type the initial state belongs to' }),
        name: z.string().meta({ description: 'Name of the page' }),
        key: z.string().meta({ description: 'Initial state key' }),
        value: z.record(z.string(), z.object({})).meta({ description: 'Initial state value' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsAppApiApiV1UiInitialState: t.procedure
    .input(z.object({ type: z.string(), name: z.string(), key: z.string() }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsAppApiApiV1UiScript: t.procedure
    .input(z.object({ type: z.string(), name: z.string(), path: z.string() }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ScriptSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsAppApiApiV1UiScript: t.procedure
    .input(
      z.object({
        type: z.string().meta({ description: 'Page type the script belongs to' }),
        name: z.string().meta({ description: 'Name of the page' }),
        path: z.string().meta({ description: 'Path to the script file inside the ExApp' }),
        afterAppId: z
          .string()
          .default('')
          .meta({ description: 'Load the script after the script of this app' })
          .exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsAppApiApiV1UiScript: t.procedure
    .input(z.object({ type: z.string(), name: z.string(), path: z.string() }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsAppApiApiV1UiStyle: t.procedure
    .input(z.object({ type: z.string(), name: z.string(), path: z.string() }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: StyleSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsAppApiApiV1UiStyle: t.procedure
    .input(
      z.object({
        type: z.string().meta({ description: 'Page type the style belongs to' }),
        name: z.string().meta({ description: 'Name of the page' }),
        path: z.string().meta({ description: 'Path to the style file inside the ExApp' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsAppApiApiV1UiStyle: t.procedure
    .input(z.object({ type: z.string(), name: z.string(), path: z.string() }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsAppApiApiV1UiSettings: t.procedure
    .input(z.object({ formId: z.string() }))
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.record(z.string(), z.object({})) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsAppApiApiV1UiSettings: t.procedure
    .input(
      z.object({
        formScheme: z
          .record(z.string(), z.object({}))
          .meta({ description: 'Declarative settings form scheme' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsAppApiApiV1UiSettings: t.procedure
    .input(z.object({ formId: z.string() }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsAppApiApiV1AiProviderTaskProcessing: t.procedure
    .input(z.object({ name: z.string() }))
    .output(
      z.object({ ocs: z.object({ meta: OCSMetaSchema, data: TaskProcessingProviderSchema }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsAppApiApiV1AiProviderTaskProcessing: t.procedure
    .input(
      z.object({
        provider: z
          .record(z.string(), z.object({}))
          .meta({ description: 'Task Processing provider definition' }),
        customTaskType: z
          .record(z.string(), z.object({}))
          .nullable()
          .meta({ description: 'Custom task type definition, or null' })
          .exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsAppApiApiV1AiProviderTaskProcessing: t.procedure
    .input(z.object({ name: z.string() }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsAppApiApiV1SetupCheck: t.procedure
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsAppApiApiV1SetupCheck: t.procedure
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
