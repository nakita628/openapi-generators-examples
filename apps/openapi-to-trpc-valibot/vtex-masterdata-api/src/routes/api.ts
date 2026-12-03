import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
  getApiDataentities: t.procedure.output(v.array(ListdataentitySchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiDataentitiesAcronym: t.procedure
    .input(v.object({ acronym: v.optional(v.string(), '{{acronym}}') }))
    .output(GetdataentityfieldsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiDataentitiesAcronymDocuments: t.procedure
    .input(v.object({ acronym: v.optional(v.string(), '{{acronym}}'), body: v.object({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDataentitiesAcronymDocuments: t.procedure
    .input(v.object({ acronym: v.optional(v.string(), '{{acronym}}'), body: v.object({}) }))
    .output(CreatenewdocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiDataentitiesAcronymDocuments: t.procedure
    .input(v.object({ acronym: v.optional(v.string(), '{{acronym}}'), body: v.object({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataentitiesAcronymDocumentsId: t.procedure
    .input(
      v.object({
        acronym: v.optional(v.string(), '{{acronym}}'),
        id: v.optional(v.string(), '{{id}}'),
      }),
    )
    .output(UsingfiltersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiDataentitiesAcronymDocumentsId: t.procedure
    .input(
      v.object({
        acronym: v.optional(v.string(), '{{acronym}}'),
        id: v.optional(v.string(), '{{id}}'),
        body: v.object({}),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiDataentitiesAcronymDocumentsId: t.procedure
    .input(
      v.object({
        acronym: v.optional(v.string(), '{{acronym}}'),
        id: v.optional(v.string(), '{{id}}'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiDataentitiesAcronymDocumentsId: t.procedure
    .input(
      v.object({
        acronym: v.optional(v.string(), '{{acronym}}'),
        id: v.optional(v.string(), '{{id}}'),
        body: v.object({}),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDataentitiesAcronymDocumentsIdClusters: t.procedure
    .input(
      v.object({
        acronym: v.optional(v.string(), '{{acronym}}'),
        id: v.optional(v.string(), '{{id}}'),
        body: v.array(v.any()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiDataentitiesAcronymDocumentsIdScore: t.procedure
    .input(
      v.object({
        acronym: v.optional(v.string(), '{{acronym}}'),
        id: v.optional(v.string(), '{{id}}'),
        body: v.pipe(v.array(PutscoresRequestSchema), v.description('')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiDataentitiesAcronymDocumentsIdScoreFieldName: t.procedure
    .input(
      v.object({
        acronym: v.optional(v.string(), '{{acronym}}'),
        id: v.optional(v.string(), '{{id}}'),
        'field-name': v.optional(v.string(), '{{field-name}}'),
        key: v.string(),
        point: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        until: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiDataentitiesAcronymDocumentsIdScoreFieldName: t.procedure
    .input(
      v.object({
        acronym: v.optional(v.string(), '{{acronym}}'),
        id: v.optional(v.string(), '{{id}}'),
        'field-name': v.optional(v.string(), '{{field-name}}'),
        key: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataentitiesAcronymDocumentsIdVersions: t.procedure
    .input(
      v.object({
        acronym: v.optional(v.string(), '{{acronym}}'),
        id: v.optional(v.string(), '{{id}}'),
      }),
    )
    .output(v.array(ListversionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataentitiesAcronymDocumentsIdVersionsVersionId: t.procedure
    .input(
      v.object({
        acronym: v.optional(v.string(), '{{acronym}}'),
        id: v.optional(v.string(), '{{id}}'),
        versionId: v.optional(v.string(), '{{versionId}}'),
      }),
    )
    .output(GetversionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiDataentitiesAcronymDocumentsIdVersionsVersionId: t.procedure
    .input(
      v.object({
        acronym: v.optional(v.string(), '{{acronym}}'),
        id: v.optional(v.string(), '{{id}}'),
        versionId: v.optional(v.string(), '{{versionId}}'),
      }),
    )
    .output(PutversionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDataentitiesAcronymDocumentsIdFieldAttachments: t.procedure
    .input(
      v.object({
        acronym: v.optional(v.string(), '{{acronym}}'),
        id: v.optional(v.string(), '{{id}}'),
        field: v.optional(v.string(), '{{field}}'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataentitiesAcronymDocumentsIdFieldAttachmentsFileName: t.procedure
    .input(
      v.object({
        acronym: v.optional(v.string(), '{{acronym}}'),
        id: v.optional(v.string(), '{{id}}'),
        field: v.optional(v.string(), '{{field}}'),
        'file-name': v.optional(v.string(), '{{file-name}}'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataentitiesAcronymScroll: t.procedure
    .input(v.object({ acronym: v.optional(v.string(), '{{acronym}}') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDataentitiesAcronymSearch: t.procedure
    .input(
      v.object({
        acronym: v.optional(v.string(), '{{acronym}}'),
        _fields: v.optional(v.string(), 'email,firstName,document'),
        _where: v.optional(v.string(), 'firstName is not null'),
        _schema: v.optional(v.string(), '{{schema}}'),
        _keyword: v.optional(v.string(), 'String to search'),
        _sort: v.optional(v.string(), 'firstName ASC'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
