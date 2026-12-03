import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TypesIdSchema, TypesScriptSourceSchema } from '../components'

const t = initTRPC.create()

export const renderRouter = t.router({
  getRenderTemplate: t.procedure
    .input(
      z.object({
        id: TypesIdSchema.meta({
          description:
            'The ID of the search template to render.\nIf no `source` is specified, this or the `<template-id>` request path parameter is required.\nIf you specify both this parameter and the `<template-id>` parameter, the API uses only `<template-id>`.',
        }).exactOptional(),
        file: z.string().exactOptional(),
        params: z
          .record(z.string(), z.object({}))
          .meta({
            description:
              'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
          })
          .exactOptional(),
        source: TypesScriptSourceSchema.meta({
          description:
            "An inline search template.\nIt supports the same parameters as the search API's request body.\nThese parameters also support Mustache variables.\nIf no `id` or `<templated-id>` is specified, this parameter is required.",
        }).exactOptional(),
      }),
    )
    .output(z.object({ template_output: z.record(z.string(), z.object({})) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRenderTemplate: t.procedure
    .input(
      z.object({
        id: TypesIdSchema.meta({
          description:
            'The ID of the search template to render.\nIf no `source` is specified, this or the `<template-id>` request path parameter is required.\nIf you specify both this parameter and the `<template-id>` parameter, the API uses only `<template-id>`.',
        }).exactOptional(),
        file: z.string().exactOptional(),
        params: z
          .record(z.string(), z.object({}))
          .meta({
            description:
              'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
          })
          .exactOptional(),
        source: TypesScriptSourceSchema.meta({
          description:
            "An inline search template.\nIt supports the same parameters as the search API's request body.\nThese parameters also support Mustache variables.\nIf no `id` or `<templated-id>` is specified, this parameter is required.",
        }).exactOptional(),
      }),
    )
    .output(z.object({ template_output: z.record(z.string(), z.object({})) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRenderTemplateId: t.procedure
    .input(
      z.object({
        id: TypesIdSchema,
        file: z.string().exactOptional(),
        params: z
          .record(z.string(), z.object({}))
          .meta({
            description:
              'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
          })
          .exactOptional(),
        source: TypesScriptSourceSchema.meta({
          description:
            "An inline search template.\nIt supports the same parameters as the search API's request body.\nThese parameters also support Mustache variables.\nIf no `id` or `<templated-id>` is specified, this parameter is required.",
        }).exactOptional(),
      }),
    )
    .output(z.object({ template_output: z.record(z.string(), z.object({})) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRenderTemplateId: t.procedure
    .input(
      z.object({
        id: TypesIdSchema,
        file: z.string().exactOptional(),
        params: z
          .record(z.string(), z.object({}))
          .meta({
            description:
              'Key-value pairs used to replace Mustache variables in the template.\nThe key is the variable name.\nThe value is the variable value.',
          })
          .exactOptional(),
        source: TypesScriptSourceSchema.meta({
          description:
            "An inline search template.\nIt supports the same parameters as the search API's request body.\nThese parameters also support Mustache variables.\nIf no `id` or `<templated-id>` is specified, this parameter is required.",
        }).exactOptional(),
      }),
    )
    .output(z.object({ template_output: z.record(z.string(), z.object({})) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
