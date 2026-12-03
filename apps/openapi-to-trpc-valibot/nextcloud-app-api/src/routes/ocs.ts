import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        level: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Log level (0 - debug, 1 - info, 2 - warning, 3 - error, 4 - fatal)'),
        ),
        message: v.pipe(v.string(), v.description('Message to log')),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsAppApiApiV1Users: t.procedure
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(v.string()) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsAppApiAppsStatusAppId: t.procedure
    .input(
      v.object({
        appId: v.string(),
        progress: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Initialization progress in percent (0-100)'),
        ),
        error: v.pipe(
          v.optional(v.string(), ''),
          v.description('Error message in case the initialization failed'),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsAppApiExAppStatus: t.procedure
    .input(
      v.object({
        progress: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Initialization progress in percent (0-100)'),
        ),
        error: v.pipe(
          v.optional(v.string(), ''),
          v.description('Error message in case the initialization failed'),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsAppApiExAppState: t.procedure
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsAppApiApiV1InfoNextcloudUrlAbsolute: t.procedure
    .input(v.object({ url: v.string() }))
    .output(
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: v.object({ absolute_url: v.string() }) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsAppApiApiV1ExAppConfig: t.procedure
    .input(
      v.object({
        configKey: v.pipe(v.string(), v.description('Configuration key')),
        configValue: v.pipe(v.object({}), v.description('Configuration value')),
        sensitive: v.pipe(
          v.optional(
            v.nullable(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            null,
          ),
          v.description(
            'Whether the value is sensitive and should be stored encrypted (1) or not (0)',
          ),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ExAppConfigSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsAppApiApiV1ExAppConfig: t.procedure
    .input(v.object({ 'configKeys[]': v.array(v.string()) }))
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsAppApiApiV1ExAppConfigGetValues: t.procedure
    .input(
      v.object({
        configKeys: v.pipe(v.array(v.string()), v.description('Configuration keys to retrieve')),
      }),
    )
    .output(
      v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(ExAppConfigValueSchema) }) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsAppApiApiV1ExAppPreference: t.procedure
    .input(
      v.object({
        configKey: v.pipe(v.string(), v.description('Preference key')),
        configValue: v.pipe(v.object({}), v.description('Preference value')),
        sensitive: v.pipe(
          v.optional(
            v.nullable(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            null,
          ),
          v.description(
            'Whether the value is sensitive and should be stored encrypted (1) or not (0)',
          ),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ExAppPreferenceSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsAppApiApiV1ExAppPreference: t.procedure
    .input(v.object({ 'configKeys[]': v.array(v.string()) }))
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsAppApiApiV1ExAppPreferenceGetValues: t.procedure
    .input(
      v.object({
        configKeys: v.pipe(v.array(v.string()), v.description('Preference keys to retrieve')),
      }),
    )
    .output(
      v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(ExAppConfigValueSchema) }) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsAppApiApiV1Notification: t.procedure
    .input(
      v.object({
        params: v.pipe(
          v.record(v.string(), v.object({})),
          v.description('Notification parameters'),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: NotificationSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsAppApiApiV1OccCommand: t.procedure
    .input(v.object({ name: v.string() }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: OccCommandSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsAppApiApiV1OccCommand: t.procedure
    .input(
      v.object({
        name: v.pipe(v.string(), v.description('Name of the command')),
        description: v.pipe(v.string(), v.description('Description of the command')),
        execute_handler: v.pipe(
          v.string(),
          v.description('Handler route called when the command is executed'),
        ),
        hidden: v.pipe(
          v.optional(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            0n,
          ),
          v.description('Whether the command is hidden from the command list (1) or not (0)'),
        ),
        arguments: v.pipe(
          v.optional(v.array(v.object({})), []),
          v.description('Command argument definitions'),
        ),
        options: v.pipe(
          v.optional(v.array(v.object({})), []),
          v.description('Command option definitions'),
        ),
        usages: v.pipe(
          v.optional(v.array(v.object({})), []),
          v.description('Example usages of the command'),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsAppApiApiV1OccCommand: t.procedure
    .input(v.object({ name: v.string() }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsAppApiApiV1TalkBot: t.procedure
    .input(
      v.object({
        name: v.pipe(v.string(), v.description('Bot display name')),
        route: v.pipe(v.string(), v.description('ExApp route that receives bot messages')),
        description: v.pipe(v.string(), v.description('Description of the bot')),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: TalkBotSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsAppApiApiV1TalkBot: t.procedure
    .input(v.object({ route: v.string() }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.boolean() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsAppApiApiV1TalkProxyAppIdRoute: t.procedure
    .input(v.object({ appId: v.string(), route: v.pipe(v.string(), v.regex(/^.+$/)) }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsAppApiApiV1UiFilesActionsMenu: t.procedure
    .input(v.object({ name: v.string() }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: FileActionSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsAppApiApiV1UiFilesActionsMenu: t.procedure
    .input(
      v.object({
        name: v.pipe(v.string(), v.description('Unique name of the action')),
        displayName: v.pipe(v.string(), v.description('Human-readable display name')),
        actionHandler: v.pipe(
          v.string(),
          v.description('Handler route called when the action is triggered'),
        ),
        icon: v.pipe(
          v.optional(v.string(), ''),
          v.description('Icon to display next to the action'),
        ),
        mime: v.pipe(
          v.optional(v.string(), 'file'),
          v.description('Mimetype the action applies to'),
        ),
        permissions: v.pipe(
          v.optional(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            31n,
          ),
          v.description('Required permissions on the file'),
        ),
        order: v.pipe(
          v.optional(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            0n,
          ),
          v.description('Ordering of the action in the menu'),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsAppApiApiV1UiFilesActionsMenu: t.procedure
    .input(v.object({ name: v.string() }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsAppApiApiV2UiFilesActionsMenu: t.procedure
    .input(
      v.object({
        name: v.pipe(v.string(), v.description('Unique name of the action')),
        displayName: v.pipe(v.string(), v.description('Human-readable display name')),
        actionHandler: v.pipe(
          v.string(),
          v.description('Handler route called when the action is triggered'),
        ),
        icon: v.pipe(
          v.optional(v.string(), ''),
          v.description('Icon to display next to the action'),
        ),
        mime: v.pipe(
          v.optional(v.string(), 'file'),
          v.description('Mimetype the action applies to'),
        ),
        permissions: v.pipe(
          v.optional(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            31n,
          ),
          v.description('Required permissions on the file'),
        ),
        order: v.pipe(
          v.optional(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            0n,
          ),
          v.description('Ordering of the action in the menu'),
        ),
        defaultAction: v.pipe(
          v.optional(v.string(), ''),
          v.description("Whether this is the default action: one of '', 'default' or 'hidden'"),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsAppApiApiV1UiTopMenu: t.procedure
    .input(v.object({ name: v.string() }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: TopMenuSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsAppApiApiV1UiTopMenu: t.procedure
    .input(
      v.object({
        name: v.pipe(v.string(), v.description('Unique name of the menu entry')),
        displayName: v.pipe(v.string(), v.description('Human-readable display name')),
        icon: v.pipe(
          v.optional(v.string(), ''),
          v.description('Icon to display for the menu entry'),
        ),
        adminRequired: v.pipe(
          v.optional(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            0n,
          ),
          v.description('Whether the entry is only visible to admins (1) or to everyone (0)'),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsAppApiApiV1UiTopMenu: t.procedure
    .input(v.object({ name: v.string() }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsAppApiApiV1UiInitialState: t.procedure
    .input(v.object({ type: v.string(), name: v.string(), key: v.string() }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: InitialStateSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsAppApiApiV1UiInitialState: t.procedure
    .input(
      v.object({
        type: v.pipe(v.string(), v.description('Page type the initial state belongs to')),
        name: v.pipe(v.string(), v.description('Name of the page')),
        key: v.pipe(v.string(), v.description('Initial state key')),
        value: v.pipe(v.record(v.string(), v.object({})), v.description('Initial state value')),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsAppApiApiV1UiInitialState: t.procedure
    .input(v.object({ type: v.string(), name: v.string(), key: v.string() }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsAppApiApiV1UiScript: t.procedure
    .input(v.object({ type: v.string(), name: v.string(), path: v.string() }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ScriptSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsAppApiApiV1UiScript: t.procedure
    .input(
      v.object({
        type: v.pipe(v.string(), v.description('Page type the script belongs to')),
        name: v.pipe(v.string(), v.description('Name of the page')),
        path: v.pipe(v.string(), v.description('Path to the script file inside the ExApp')),
        afterAppId: v.pipe(
          v.optional(v.string(), ''),
          v.description('Load the script after the script of this app'),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsAppApiApiV1UiScript: t.procedure
    .input(v.object({ type: v.string(), name: v.string(), path: v.string() }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsAppApiApiV1UiStyle: t.procedure
    .input(v.object({ type: v.string(), name: v.string(), path: v.string() }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: StyleSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsAppApiApiV1UiStyle: t.procedure
    .input(
      v.object({
        type: v.pipe(v.string(), v.description('Page type the style belongs to')),
        name: v.pipe(v.string(), v.description('Name of the page')),
        path: v.pipe(v.string(), v.description('Path to the style file inside the ExApp')),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsAppApiApiV1UiStyle: t.procedure
    .input(v.object({ type: v.string(), name: v.string(), path: v.string() }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsAppApiApiV1UiSettings: t.procedure
    .input(v.object({ formId: v.string() }))
    .output(
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: v.record(v.string(), v.object({})) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsAppApiApiV1UiSettings: t.procedure
    .input(
      v.object({
        formScheme: v.pipe(
          v.record(v.string(), v.object({})),
          v.description('Declarative settings form scheme'),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsAppApiApiV1UiSettings: t.procedure
    .input(v.object({ formId: v.string() }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsAppApiApiV1AiProviderTaskProcessing: t.procedure
    .input(v.object({ name: v.string() }))
    .output(
      v.object({ ocs: v.object({ meta: OCSMetaSchema, data: TaskProcessingProviderSchema }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsAppApiApiV1AiProviderTaskProcessing: t.procedure
    .input(
      v.object({
        provider: v.pipe(
          v.record(v.string(), v.object({})),
          v.description('Task Processing provider definition'),
        ),
        customTaskType: v.optional(
          v.pipe(
            v.nullable(v.record(v.string(), v.object({}))),
            v.description('Custom task type definition, or null'),
          ),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsAppApiApiV1AiProviderTaskProcessing: t.procedure
    .input(v.object({ name: v.string() }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsAppApiApiV1SetupCheck: t.procedure
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsAppApiApiV1SetupCheck: t.procedure
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
