import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreatenewdocumentSchema,
  GetdataentityfieldsSchema,
  GetversionSchema,
  ListdataentitySchema,
  ListversionSchema,
  PutscoresRequestSchema,
  PutversionSchema,
  UsingfiltersSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiDataentities: t.procedure.output(z.array(ListdataentitySchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiDataentitiesAcronym: t.procedure
    .input(z.object({ acronym: z.string().default('{{acronym}}') }))
    .output(GetdataentityfieldsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiDataentitiesAcronymDocuments: t.procedure
    .input(z.object({ acronym: z.string().default('{{acronym}}'), body: z.object({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDataentitiesAcronymDocuments: t.procedure
    .input(z.object({ acronym: z.string().default('{{acronym}}'), body: z.object({}) }))
    .output(CreatenewdocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiDataentitiesAcronymDocuments: t.procedure
    .input(z.object({ acronym: z.string().default('{{acronym}}'), body: z.object({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataentitiesAcronymDocumentsId: t.procedure
    .input(
      z.object({ acronym: z.string().default('{{acronym}}'), id: z.string().default('{{id}}') }),
    )
    .output(UsingfiltersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiDataentitiesAcronymDocumentsId: t.procedure
    .input(
      z.object({
        acronym: z.string().default('{{acronym}}'),
        id: z.string().default('{{id}}'),
        body: z.object({}),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiDataentitiesAcronymDocumentsId: t.procedure
    .input(
      z.object({ acronym: z.string().default('{{acronym}}'), id: z.string().default('{{id}}') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiDataentitiesAcronymDocumentsId: t.procedure
    .input(
      z.object({
        acronym: z.string().default('{{acronym}}'),
        id: z.string().default('{{id}}'),
        body: z.object({}),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDataentitiesAcronymDocumentsIdClusters: t.procedure
    .input(
      z.object({
        acronym: z.string().default('{{acronym}}'),
        id: z.string().default('{{id}}'),
        body: z.array(z.any()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiDataentitiesAcronymDocumentsIdScore: t.procedure
    .input(
      z.object({
        acronym: z.string().default('{{acronym}}'),
        id: z.string().default('{{id}}'),
        body: z.array(PutscoresRequestSchema).meta({ description: '' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiDataentitiesAcronymDocumentsIdScoreFieldName: t.procedure
    .input(
      z.object({
        acronym: z.string().default('{{acronym}}'),
        id: z.string().default('{{id}}'),
        'field-name': z.string().default('{{field-name}}'),
        key: z.string(),
        point: z.int32(),
        until: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiDataentitiesAcronymDocumentsIdScoreFieldName: t.procedure
    .input(
      z.object({
        acronym: z.string().default('{{acronym}}'),
        id: z.string().default('{{id}}'),
        'field-name': z.string().default('{{field-name}}'),
        key: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataentitiesAcronymDocumentsIdVersions: t.procedure
    .input(
      z.object({ acronym: z.string().default('{{acronym}}'), id: z.string().default('{{id}}') }),
    )
    .output(z.array(ListversionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataentitiesAcronymDocumentsIdVersionsVersionId: t.procedure
    .input(
      z.object({
        acronym: z.string().default('{{acronym}}'),
        id: z.string().default('{{id}}'),
        versionId: z.string().default('{{versionId}}'),
      }),
    )
    .output(GetversionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiDataentitiesAcronymDocumentsIdVersionsVersionId: t.procedure
    .input(
      z.object({
        acronym: z.string().default('{{acronym}}'),
        id: z.string().default('{{id}}'),
        versionId: z.string().default('{{versionId}}'),
      }),
    )
    .output(PutversionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDataentitiesAcronymDocumentsIdFieldAttachments: t.procedure
    .input(
      z.object({
        acronym: z.string().default('{{acronym}}'),
        id: z.string().default('{{id}}'),
        field: z.string().default('{{field}}'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataentitiesAcronymDocumentsIdFieldAttachmentsFileName: t.procedure
    .input(
      z.object({
        acronym: z.string().default('{{acronym}}'),
        id: z.string().default('{{id}}'),
        field: z.string().default('{{field}}'),
        'file-name': z.string().default('{{file-name}}'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataentitiesAcronymScroll: t.procedure
    .input(z.object({ acronym: z.string().default('{{acronym}}') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataentitiesAcronymSearch: t.procedure
    .input(
      z.object({
        acronym: z.string().default('{{acronym}}'),
        _fields: z.string().default('email,firstName,document').exactOptional(),
        _where: z.string().default('firstName is not null').exactOptional(),
        _schema: z.string().default('{{schema}}').exactOptional(),
        _keyword: z.string().default('String to search').exactOptional(),
        _sort: z.string().default('firstName ASC').exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
