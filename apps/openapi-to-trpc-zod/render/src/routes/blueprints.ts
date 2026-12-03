import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BlueprintWithCursorSchema, SyncWithCursorSchema } from '../components'

const t = initTRPC.create()

export const blueprintsRouter = t.router({
  getBlueprints: t.procedure
    .input(
      z.object({
        ownerId: z.array(z.string()).exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(100)
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    )
    .output(z.array(BlueprintWithCursorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBlueprintsValidate: t.procedure
    .output(
      z.object({
        valid: z
          .boolean()
          .meta({
            description:
              'If `true`, the Blueprint validated successfully. If `false`, at least one validation error occurred.',
          }),
        errors: z
          .array(
            z.object({
              path: z
                .string()
                .meta({
                  description: 'The path to the field with the error (e.g., `services[0].plan`)',
                })
                .exactOptional(),
              error: z.string().meta({ description: 'The error message' }),
              line: z
                .int()
                .meta({ description: 'The line number in the YAML file (1-indexed)' })
                .exactOptional(),
              column: z
                .int()
                .meta({ description: 'The column number in the YAML file (1-indexed)' })
                .exactOptional(),
            }),
          )
          .meta({ description: 'A list of validation errors. Only present if `valid` is `false`.' })
          .exactOptional(),
        plan: z
          .object({
            services: z
              .array(z.string())
              .meta({
                description:
                  'The names of services that would be created as part of the Blueprint.',
              })
              .exactOptional(),
            databases: z
              .array(z.string())
              .meta({
                description:
                  'The names of Render Postgres databases that would be created as part of the Blueprint.',
              })
              .exactOptional(),
            keyValue: z
              .array(z.string())
              .meta({
                description:
                  'The names of Render Key Value instances that would be created as part of the Blueprint.',
              })
              .exactOptional(),
            envGroups: z
              .array(z.string())
              .meta({
                description:
                  'The names of environment groups that would be created as part of the Blueprint.',
              })
              .exactOptional(),
            workflows: z
              .array(z.string())
              .meta({
                description:
                  'The names of workflows that would be created as part of the Blueprint.',
              })
              .exactOptional(),
            totalActions: z
              .int()
              .meta({
                description:
                  'The total number of actions that would be performed by the Blueprint. In addition to created resources, this includes modifications to individual configuration fields.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'A summary of the resources that would be created as part of the Blueprint. Only present if `valid` is `true`.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBlueprintsBlueprintId: t.procedure
    .input(
      z.object({
        blueprintId: z
          .string()
          .regex(/^exs-[0-9a-z]{20}$/)
          .meta({ examples: ['exs-cph1rs3idesc73a2b2mg'] }),
      }),
    )
    .output(
      z.object({
        id: Paths1blueprints1BlueprintIdParameters0Schema,
        ownerId: z.string().meta({ description: 'ID of the workspace that owns this Blueprint.' }),
        name: z.string(),
        status: z
          .enum(['created', 'paused', 'in_sync', 'syncing', 'error'])
          .meta({
            description: 'A Blueprint has status `created` until its first Sync is approved.',
          }),
        autoSync: z.lazy(
          () =>
            Paths1blueprints1BlueprintIdPatchRequestBodyContentApplication1jsonSchemaPropertiesAutoSync,
        ),
        repo: z.string(),
        branch: z.string(),
        path: z.lazy(
          () =>
            Paths1blueprints1BlueprintIdPatchRequestBodyContentApplication1jsonSchemaPropertiesPath,
        ),
        lastSync: z.iso.datetime({ offset: true }).exactOptional(),
        resources: z.array(
          z.object({
            id: z.string(),
            name: z.string(),
            type: z
              .enum([
                'static_site',
                'web_service',
                'private_service',
                'background_worker',
                'cron_job',
                'redis',
                'key_value',
                'postgres',
                'environment_group',
                'build_source',
                'workflow',
              ])
              .meta({ description: 'type of the resource (ex. web_service or postgres)' }),
          }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBlueprintsBlueprintId: t.procedure
    .input(
      z.object({
        blueprintId: z
          .string()
          .regex(/^exs-[0-9a-z]{20}$/)
          .meta({ examples: ['exs-cph1rs3idesc73a2b2mg'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBlueprintsBlueprintId: t.procedure
    .input(
      z.object({
        blueprintId: z
          .string()
          .regex(/^exs-[0-9a-z]{20}$/)
          .meta({ examples: ['exs-cph1rs3idesc73a2b2mg'] }),
        name: z.string().exactOptional(),
        autoSync: z
          .boolean()
          .meta({
            description:
              'Configuration value that controls whether or not this blueprint will be re-synced on each git push to the configured branch.\nEven when true, autoSync will not apply when the blueprint has the Created status, which indicates its first sync has not yet been approved.\nOther conditions, such as a locked workspace, can also prevent automatic syncing even when this is true.\n',
          })
          .exactOptional(),
        path: z
          .string()
          .meta({
            description: 'Path to the Blueprint file in the repository',
            examples: ['render.yaml'],
          })
          .exactOptional(),
        branch: z
          .string()
          .min(1)
          .meta({
            description:
              'The Git branch to read the Blueprint file from. Requires Blueprint onboarding early access.\nThe branch must contain a Blueprint file at the configured path.\nUpdating this field does not plan a sync.\n',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        id: Paths1blueprints1BlueprintIdParameters0Schema,
        ownerId: z.string().meta({ description: 'ID of the workspace that owns this Blueprint.' }),
        name: z.string(),
        status: z.lazy(
          () =>
            Paths1blueprints1BlueprintIdGetResponses200ContentApplication1jsonSchemaPropertiesStatus,
        ),
        autoSync: z.lazy(
          () =>
            Paths1blueprints1BlueprintIdPatchRequestBodyContentApplication1jsonSchemaPropertiesAutoSync,
        ),
        repo: z.string(),
        branch: z.string(),
        path: z.lazy(
          () =>
            Paths1blueprints1BlueprintIdPatchRequestBodyContentApplication1jsonSchemaPropertiesPath,
        ),
        lastSync: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBlueprintsBlueprintIdSyncs: t.procedure
    .input(
      z.object({
        cursor: z.string().exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(100)
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    )
    .output(z.array(SyncWithCursorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
