import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AbTestCreateRequestVNextSchema,
  AbTestEndRequestVNextSchema,
  AbTestRerunRequestVNextSchema,
  AttachToLangPrimaryRequestVNextSchema,
  BatchInputContentFolderSchema,
  BatchInputPageSchema,
  BatchInputStringSchema,
  BatchResponseContentFolderSchema,
  BatchResponseContentFolderWithErrorsSchema,
  BatchResponsePageSchema,
  BatchResponsePageWithErrorsSchema,
  CollectionResponseWithTotalContentFolderForwardPagingSchema,
  CollectionResponseWithTotalContentFolderVersionSchema,
  CollectionResponseWithTotalPageForwardPagingSchema,
  CollectionResponseWithTotalPageVersionSchema,
  ContentCloneRequestVNextSchema,
  ContentFolderSchema,
  ContentFolderVersionSchema,
  ContentLanguageCloneRequestVNextSchema,
  ContentLanguageVariationSchema,
  ContentScheduleRequestVNextSchema,
  DetachFromLangGroupRequestVNextSchema,
  LayoutSectionSchema,
  PageSchema,
  PageVersionSchema,
  PublicAccessRuleSchema,
  SetNewLanguagePrimaryRequestVNextSchema,
  UpdateLanguagesRequestVNextSchema,
} from '../components'

const t = initTRPC.create()

export const cmsRouter = t.router({
  getCmsPages202609LandingPages: t.procedure
    .input(
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        archived: z
          .boolean()
          .meta({ examples: [null] })
          .exactOptional(),
        createdAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        createdAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        createdBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
        property: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        sort: z
          .array(z.string().meta({ examples: [null] }))
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        updatedBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(CollectionResponseWithTotalPageForwardPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsPages202609LandingPages: t.procedure
    .input(PageSchema)
    .output(PageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsPages202609LandingPagesAbTestCreateVariation: t.procedure
    .input(AbTestCreateRequestVNextSchema)
    .output(PageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsPages202609LandingPagesAbTestEnd: t.procedure
    .input(AbTestEndRequestVNextSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsPages202609LandingPagesAbTestRerun: t.procedure
    .input(AbTestRerunRequestVNextSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsPages202609LandingPagesBatchArchive: t.procedure
    .input(BatchInputStringSchema)
    .output(BatchResponsePageWithErrorsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsPages202609LandingPagesBatchCreate: t.procedure
    .input(BatchInputPageSchema)
    .output(BatchResponsePageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsPages202609LandingPagesBatchRead: t.procedure
    .input(
      z.object({
        archived: z
          .boolean()
          .meta({ examples: [null] })
          .exactOptional(),
        inputs: z
          .array(z.string().meta({ examples: [null] }))
          .meta({ description: 'Strings to input.', examples: [null] }),
      }),
    )
    .output(BatchResponsePageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsPages202609LandingPagesBatchUpdate: t.procedure
    .input(
      z.object({
        archived: z
          .boolean()
          .meta({ examples: [null] })
          .exactOptional(),
        inputs: z
          .array(z.object({}).meta({ examples: [null] }))
          .meta({ description: 'JSON nodes to input.', examples: [null] }),
      }),
    )
    .output(BatchResponsePageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsPages202609LandingPagesClone: t.procedure
    .input(ContentCloneRequestVNextSchema)
    .output(PageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCmsPages202609LandingPagesFolders: t.procedure
    .input(
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        archived: z
          .boolean()
          .meta({ examples: [null] })
          .exactOptional(),
        createdAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        createdAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        createdBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
        property: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        sort: z
          .array(z.string().meta({ examples: [null] }))
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        updatedBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(CollectionResponseWithTotalContentFolderForwardPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsPages202609LandingPagesFolders: t.procedure
    .input(ContentFolderSchema)
    .output(ContentFolderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsPages202609LandingPagesFoldersBatchArchive: t.procedure
    .input(BatchInputStringSchema)
    .output(BatchResponseContentFolderWithErrorsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsPages202609LandingPagesFoldersBatchCreate: t.procedure
    .input(BatchInputContentFolderSchema)
    .output(BatchResponseContentFolderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsPages202609LandingPagesFoldersBatchRead: t.procedure
    .input(
      z.object({
        archived: z
          .boolean()
          .meta({ examples: [null] })
          .exactOptional(),
        inputs: z
          .array(z.string().meta({ examples: [null] }))
          .meta({ description: 'Strings to input.', examples: [null] }),
      }),
    )
    .output(BatchResponseContentFolderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsPages202609LandingPagesFoldersBatchUpdate: t.procedure
    .input(
      z.object({
        archived: z
          .boolean()
          .meta({ examples: [null] })
          .exactOptional(),
        inputs: z
          .array(z.object({}).meta({ examples: [null] }))
          .meta({ description: 'JSON nodes to input.', examples: [null] }),
      }),
    )
    .output(BatchResponseContentFolderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCmsPages202609LandingPagesFoldersObjectId: t.procedure
    .input(
      z.object({
        objectId: z.string().meta({ examples: [null] }),
        archived: z
          .boolean()
          .meta({ examples: [null] })
          .exactOptional(),
        property: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(ContentFolderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCmsPages202609LandingPagesFoldersObjectId: t.procedure
    .input(
      z.object({
        objectId: z.string().meta({ examples: [null] }),
        archived: z
          .boolean()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCmsPages202609LandingPagesFoldersObjectId: t.procedure
    .input(
      z.object({
        objectId: z.string().meta({ examples: [null] }),
        archived: z
          .boolean()
          .meta({ examples: [null] })
          .exactOptional(),
        category: z
          .int32()
          .meta({
            description:
              'The type of object this folder applies to. Should always be LANDING_PAGE.',
            examples: [null],
          }),
        created: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The timestamp indicating when the content folder was created.',
            examples: [null],
          }),
        deletedAt: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The timestamp (ISO8601 format) when this content folder was deleted.',
            examples: [null],
          }),
        id: z
          .string()
          .meta({ description: 'The unique ID of the content folder.', examples: [null] }),
        name: z
          .string()
          .meta({
            description: 'The name of the folder which will show up in the app dashboard',
            examples: [null],
          }),
        parentFolderId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'The ID of the content folder this folder is nested under',
            examples: [null],
          }),
        updated: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The timestamp indicating when the content folder was last updated.',
            examples: [null],
          }),
      }),
    )
    .output(ContentFolderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCmsPages202609LandingPagesFoldersObjectIdRevisions: t.procedure
    .input(
      z.object({
        objectId: z.string().meta({ examples: [null] }),
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        before: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(CollectionResponseWithTotalContentFolderVersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCmsPages202609LandingPagesFoldersObjectIdRevisionsRevisionId: t.procedure
    .input(
      z.object({
        objectId: z.string().meta({ examples: [null] }),
        revisionId: z.string().meta({ examples: [null] }),
      }),
    )
    .output(ContentFolderVersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsPages202609LandingPagesFoldersObjectIdRevisionsRevisionIdRestore: t.procedure
    .input(
      z.object({
        objectId: z.string().meta({ examples: [null] }),
        revisionId: z.string().meta({ examples: [null] }),
      }),
    )
    .output(ContentFolderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsPages202609LandingPagesMultiLanguageAttachToLangGroup: t.procedure
    .input(AttachToLangPrimaryRequestVNextSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsPages202609LandingPagesMultiLanguageCreateLanguageVariation: t.procedure
    .input(ContentLanguageCloneRequestVNextSchema)
    .output(PageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsPages202609LandingPagesMultiLanguageDetachFromLangGroup: t.procedure
    .input(DetachFromLangGroupRequestVNextSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCmsPages202609LandingPagesMultiLanguageSetNewLangPrimary: t.procedure
    .input(SetNewLanguagePrimaryRequestVNextSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsPages202609LandingPagesMultiLanguageUpdateLanguages: t.procedure
    .input(UpdateLanguagesRequestVNextSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsPages202609LandingPagesSchedule: t.procedure
    .input(ContentScheduleRequestVNextSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCmsPages202609LandingPagesObjectId: t.procedure
    .input(
      z.object({
        objectId: z.string().meta({ examples: [null] }),
        archived: z
          .boolean()
          .meta({ examples: [null] })
          .exactOptional(),
        property: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(PageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCmsPages202609LandingPagesObjectId: t.procedure
    .input(
      z.object({
        objectId: z.string().meta({ examples: [null] }),
        archived: z
          .boolean()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCmsPages202609LandingPagesObjectId: t.procedure
    .input(
      z.object({
        objectId: z.string().meta({ examples: [null] }),
        archived: z
          .boolean()
          .meta({ examples: [null] })
          .exactOptional(),
        abStatus: z
          .enum([
            'automated_loser_variant',
            'automated_master',
            'automated_variant',
            'loser_variant',
            'mab_master',
            'mab_variant',
            'master',
            'variant',
          ])
          .meta({
            description: 'The status of the AB test associated with this page, if applicable',
            examples: [null],
          }),
        abTestId: z
          .string()
          .meta({
            description: 'The ID of the AB test associated with this page, if applicable',
            examples: [null],
          }),
        archivedAt: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The timestamp when this page was deleted.', examples: [null] }),
        archivedInDashboard: z
          .boolean()
          .meta({
            description:
              'If True, the page will not show up in your dashboard, although the page could still be live.',
            examples: [null],
          }),
        attachedStylesheets: z
          .array(
            z
              .record(z.string(), z.object({}).meta({ examples: [null] }))
              .meta({ examples: [null] }),
          )
          .meta({
            description:
              'List of stylesheets to attach to this page. These stylesheets are attached to just this page. Order of precedence is bottom to top, just like in the HTML.',
            examples: [null],
          }),
        authorName: z
          .string()
          .meta({ description: 'The name of the user that updated this page.', examples: [null] }),
        campaign: z
          .string()
          .meta({
            description: 'The GUID of the marketing campaign this page is a part of.',
            examples: [null],
          }),
        categoryId: z
          .int32()
          .meta({
            description: 'ID of the type of object this is. Should always .',
            examples: [null],
          }),
        contentGroupId: z
          .string()
          .meta({
            description:
              'Required when creating or cloning blog posts. The unique identifier for the content group associated with the blog. ',
            examples: [null],
          }),
        contentTypeCategory: z
          .enum([
            '0',
            '1',
            '10',
            '11',
            '12',
            '13',
            '14',
            '15',
            '16',
            '17',
            '18',
            '19',
            '2',
            '20',
            '21',
            '22',
            '3',
            '4',
            '5',
            '6',
            '7',
            '8',
            '9',
          ])
          .meta({
            description:
              'An ENUM descibing the type of this object. Should be either LANDING_PAGE or SITE_PAGE.',
            examples: [null],
          }),
        created: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The timestamp indicating when the page was created.',
            examples: [null],
          }),
        createdById: z
          .string()
          .meta({ description: 'The ID of the user that created this page.', examples: [null] }),
        currentState: z
          .enum([
            'AGENT_GENERATED',
            'AUTOMATED',
            'AUTOMATED_AB',
            'AUTOMATED_AB_VARIANT',
            'AUTOMATED_DRAFT',
            'AUTOMATED_DRAFT_AB',
            'AUTOMATED_DRAFT_ABVARIANT',
            'AUTOMATED_FOR_FORM',
            'AUTOMATED_FOR_FORM_BUFFER',
            'AUTOMATED_FOR_FORM_DRAFT',
            'AUTOMATED_FOR_FORM_LEGACY',
            'AUTOMATED_LOSER_ABVARIANT',
            'AUTOMATED_SENDING',
            'BLOG_EMAIL_DRAFT',
            'BLOG_EMAIL_PUBLISHED',
            'DRAFT',
            'DRAFT_AB',
            'DRAFT_AB_VARIANT',
            'ERROR',
            'LOSER_AB_VARIANT',
            'PAGE_STUB',
            'PRE_PROCESSING',
            'PROCESSING',
            'PUBLISHED',
            'PUBLISHED_AB',
            'PUBLISHED_AB_VARIANT',
            'PUBLISHED_OR_SCHEDULED',
            'RSS_TO_EMAIL_DRAFT',
            'RSS_TO_EMAIL_PUBLISHED',
            'SCHEDULED',
            'SCHEDULED_AB',
            'SCHEDULED_OR_PUBLISHED',
          ])
          .meta({
            description: 'A generated ENUM descibing the current state of this page.',
            examples: [null],
          }),
        currentlyPublished: z
          .boolean()
          .meta({
            description: 'Indicates whether the page is currently published.',
            examples: [null],
          }),
        domain: z
          .string()
          .meta({
            description:
              'The domain this page will resolve to. If null, the page will default to the primary domain for this content type.',
            examples: [null],
          }),
        dynamicPageDataSourceId: z
          .string()
          .meta({
            description: 'The identifier for the data source used by the dynamic page.',
            examples: [null],
          }),
        dynamicPageDataSourceType: z
          .int32()
          .meta({
            description: 'The type of data source used by the dynamic page.',
            examples: [null],
          }),
        dynamicPageHubDbTableId: z
          .string()
          .meta({
            description: 'The ID of the HubDB table this page references, if applicable',
            examples: [null],
          }),
        enableDomainStylesheets: z
          .boolean()
          .meta({
            description:
              'Boolean to determine whether or not the styles from the template should be applied.',
            examples: [null],
          }),
        enableLayoutStylesheets: z
          .boolean()
          .meta({
            description:
              'Boolean to determine whether or not the styles from the template should be applied.',
            examples: [null],
          }),
        featuredImage: z
          .string()
          .meta({ description: 'The featuredImage of this page.', examples: [null] }),
        featuredImageAltText: z
          .string()
          .meta({ description: 'Alt Text of the featuredImage.', examples: [null] }),
        folderId: z
          .string()
          .meta({
            description:
              'The ID of the associated folder this landing page is organized under in the app dashboard.',
            examples: [null],
          }),
        footerHtml: z
          .string()
          .meta({
            description:
              'Custom HTML for embed codes, javascript that should be placed before the </body> tag of the page.',
            examples: [null],
          }),
        headHtml: z
          .string()
          .meta({
            description:
              'Custom HTML for embed codes, javascript, etc. that goes in the <head> tag of the page.',
            examples: [null],
          }),
        htmlTitle: z
          .string()
          .meta({ description: 'The html title of this page.', examples: [null] }),
        id: z.string().meta({ description: 'The unique ID of the page.', examples: [null] }),
        includeDefaultCustomCss: z
          .boolean()
          .meta({
            description:
              'Boolean to determine whether or not the Primary CSS Files should be applied.',
            examples: [null],
          }),
        language: z
          .enum([
            'aa',
            'ab',
            'ae',
            'af',
            'af-na',
            'af-za',
            'agq',
            'agq-cm',
            'ak',
            'ak-gh',
            'am',
            'am-et',
            'an',
            'ann',
            'ann-ng',
            'ar',
            'ar-001',
            'ar-ae',
            'ar-bh',
            'ar-dj',
            'ar-dz',
            'ar-eg',
            'ar-eh',
            'ar-er',
            'ar-il',
            'ar-iq',
            'ar-jo',
            'ar-km',
            'ar-kw',
            'ar-lb',
            'ar-ly',
            'ar-ma',
            'ar-mr',
            'ar-om',
            'ar-ps',
            'ar-qa',
            'ar-sa',
            'ar-sd',
            'ar-so',
            'ar-ss',
            'ar-sy',
            'ar-td',
            'ar-tn',
            'ar-ye',
            'as',
            'as-in',
            'asa',
            'asa-tz',
            'ast',
            'ast-es',
            'av',
            'ay',
            'az',
            'az-az',
            'ba',
            'bal',
            'bal-pk',
            'bas',
            'bas-cm',
            'be',
            'be-by',
            'bem',
            'bem-zm',
            'bez',
            'bez-tz',
            'bg',
            'bg-bg',
            'bgc',
            'bgc-in',
            'bho',
            'bho-in',
            'bi',
            'blo',
            'blo-bj',
            'bm',
            'bm-ml',
            'bn',
            'bn-bd',
            'bn-in',
            'bo',
            'bo-cn',
            'bo-in',
            'br',
            'br-fr',
            'brx',
            'brx-in',
            'bs',
            'bs-ba',
            'ca',
            'ca-ad',
            'ca-es',
            'ca-fr',
            'ca-it',
            'ccp',
            'ccp-bd',
            'ccp-in',
            'ce',
            'ce-ru',
            'ceb',
            'ceb-ph',
            'cgg',
            'cgg-ug',
            'ch',
            'chr',
            'chr-us',
            'ckb',
            'ckb-iq',
            'ckb-ir',
            'co',
            'cr',
            'cs',
            'cs-cz',
            'csw',
            'csw-ca',
            'cu',
            'cu-ru',
            'cv',
            'cv-ru',
            'cy',
            'cy-gb',
            'da',
            'da-dk',
            'da-gl',
            'dav',
            'dav-ke',
            'de',
            'de-at',
            'de-be',
            'de-ch',
            'de-de',
            'de-gr',
            'de-it',
            'de-li',
            'de-lu',
            'dje',
            'dje-ne',
            'doi',
            'doi-in',
            'dsb',
            'dsb-de',
            'dua',
            'dua-cm',
            'dv',
            'dyo',
            'dyo-sn',
            'dz',
            'dz-bt',
            'ebu',
            'ebu-ke',
            'ee',
            'ee-gh',
            'ee-tg',
            'el',
            'el-cy',
            'el-gr',
            'en',
            'en-001',
            'en-150',
            'en-ae',
            'en-ag',
            'en-ai',
            'en-as',
            'en-at',
            'en-au',
            'en-bb',
            'en-be',
            'en-bi',
            'en-bm',
            'en-bs',
            'en-bw',
            'en-bz',
            'en-ca',
            'en-cc',
            'en-ch',
            'en-ck',
            'en-cm',
            'en-cn',
            'en-cx',
            'en-cy',
            'en-cz',
            'en-de',
            'en-dg',
            'en-dk',
            'en-dm',
            'en-ee',
            'en-eg',
            'en-er',
            'en-es',
            'en-fi',
            'en-fj',
            'en-fk',
            'en-fm',
            'en-fr',
            'en-gb',
            'en-gd',
            'en-gg',
            'en-gh',
            'en-gi',
            'en-gm',
            'en-gs',
            'en-gu',
            'en-gy',
            'en-hk',
            'en-hu',
            'en-id',
            'en-ie',
            'en-il',
            'en-im',
            'en-in',
            'en-io',
            'en-it',
            'en-je',
            'en-jm',
            'en-ke',
            'en-ki',
            'en-kn',
            'en-ky',
            'en-lc',
            'en-lr',
            'en-ls',
            'en-lu',
            'en-mg',
            'en-mh',
            'en-mo',
            'en-mp',
            'en-ms',
            'en-mt',
            'en-mu',
            'en-mv',
            'en-mw',
            'en-mx',
            'en-my',
            'en-na',
            'en-nf',
            'en-ng',
            'en-nl',
            'en-no',
            'en-nr',
            'en-nu',
            'en-nz',
            'en-pg',
            'en-ph',
            'en-pk',
            'en-pl',
            'en-pn',
            'en-pr',
            'en-pt',
            'en-pw',
            'en-ro',
            'en-rw',
            'en-sb',
            'en-sc',
            'en-sd',
            'en-se',
            'en-sg',
            'en-sh',
            'en-si',
            'en-sk',
            'en-sl',
            'en-ss',
            'en-sx',
            'en-sz',
            'en-tc',
            'en-th',
            'en-tk',
            'en-tn',
            'en-to',
            'en-tt',
            'en-tv',
            'en-tz',
            'en-ug',
            'en-um',
            'en-us',
            'en-vc',
            'en-vg',
            'en-vi',
            'en-vn',
            'en-vu',
            'en-ws',
            'en-za',
            'en-zm',
            'en-zw',
            'eo',
            'eo-001',
            'es',
            'es-419',
            'es-ar',
            'es-bo',
            'es-br',
            'es-bz',
            'es-cl',
            'es-co',
            'es-cr',
            'es-cu',
            'es-do',
            'es-ea',
            'es-ec',
            'es-es',
            'es-gq',
            'es-gt',
            'es-hn',
            'es-ic',
            'es-mx',
            'es-ni',
            'es-pa',
            'es-pe',
            'es-ph',
            'es-pr',
            'es-py',
            'es-sv',
            'es-us',
            'es-uy',
            'es-ve',
            'et',
            'et-ee',
            'eu',
            'eu-es',
            'ewo',
            'ewo-cm',
            'fa',
            'fa-af',
            'fa-ir',
            'ff',
            'ff-bf',
            'ff-cm',
            'ff-gh',
            'ff-gm',
            'ff-gn',
            'ff-gw',
            'ff-lr',
            'ff-mr',
            'ff-ne',
            'ff-ng',
            'ff-sl',
            'ff-sn',
            'fi',
            'fi-fi',
            'fil',
            'fil-ph',
            'fj',
            'fo',
            'fo-dk',
            'fo-fo',
            'fr',
            'fr-be',
            'fr-bf',
            'fr-bi',
            'fr-bj',
            'fr-bl',
            'fr-ca',
            'fr-cd',
            'fr-cf',
            'fr-cg',
            'fr-ch',
            'fr-ci',
            'fr-cm',
            'fr-dj',
            'fr-dz',
            'fr-fr',
            'fr-ga',
            'fr-gf',
            'fr-gn',
            'fr-gp',
            'fr-gq',
            'fr-ht',
            'fr-km',
            'fr-lu',
            'fr-ma',
            'fr-mc',
            'fr-mf',
            'fr-mg',
            'fr-ml',
            'fr-mq',
            'fr-mr',
            'fr-mu',
            'fr-nc',
            'fr-ne',
            'fr-pf',
            'fr-pm',
            'fr-re',
            'fr-rw',
            'fr-sc',
            'fr-sn',
            'fr-sy',
            'fr-td',
            'fr-tg',
            'fr-tn',
            'fr-vu',
            'fr-wf',
            'fr-yt',
            'frr',
            'frr-de',
            'fur',
            'fur-it',
            'fy',
            'fy-nl',
            'ga',
            'ga-gb',
            'ga-ie',
            'gaa',
            'gaa-gh',
            'gd',
            'gd-gb',
            'gl',
            'gl-es',
            'gn',
            'gsw',
            'gsw-ch',
            'gsw-fr',
            'gsw-li',
            'gu',
            'gu-in',
            'guz',
            'guz-ke',
            'gv',
            'gv-im',
            'ha',
            'ha-gh',
            'ha-ne',
            'ha-ng',
            'haw',
            'haw-us',
            'he',
            'he-il',
            'hi',
            'hi-in',
            'hmn',
            'ho',
            'hr',
            'hr-ba',
            'hr-hr',
            'hsb',
            'hsb-de',
            'ht',
            'ht-ht',
            'hu',
            'hu-hu',
            'hy',
            'hy-am',
            'hz',
            'ia',
            'ia-001',
            'id',
            'id-id',
            'ie',
            'ie-ee',
            'ig',
            'ig-ng',
            'ii',
            'ii-cn',
            'ik',
            'io',
            'is',
            'is-is',
            'it',
            'it-ch',
            'it-it',
            'it-sm',
            'it-va',
            'iu',
            'ja',
            'ja-jp',
            'jgo',
            'jgo-cm',
            'jmc',
            'jmc-tz',
            'jv',
            'jv-id',
            'ka',
            'ka-ge',
            'kab',
            'kab-dz',
            'kam',
            'kam-ke',
            'kar',
            'kde',
            'kde-tz',
            'kea',
            'kea-cv',
            'kg',
            'kgp',
            'kgp-br',
            'kh',
            'khq',
            'khq-ml',
            'ki',
            'ki-ke',
            'kj',
            'kk',
            'kk-kz',
            'kkj',
            'kkj-cm',
            'kl',
            'kl-gl',
            'kln',
            'kln-ke',
            'km',
            'km-kh',
            'kn',
            'kn-in',
            'ko',
            'ko-cn',
            'ko-kp',
            'ko-kr',
            'kok',
            'kok-in',
            'kr',
            'ks',
            'ks-in',
            'ksb',
            'ksb-tz',
            'ksf',
            'ksf-cm',
            'ksh',
            'ksh-de',
            'ku',
            'ku-tr',
            'kv',
            'kw',
            'kw-gb',
            'kxv',
            'kxv-in',
            'ky',
            'ky-kg',
            'la',
            'lag',
            'lag-tz',
            'lb',
            'lb-lu',
            'lg',
            'lg-ug',
            'li',
            'lij',
            'lij-it',
            'lkt',
            'lkt-us',
            'lmo',
            'lmo-it',
            'ln',
            'ln-ao',
            'ln-cd',
            'ln-cf',
            'ln-cg',
            'lo',
            'lo-la',
            'lrc',
            'lrc-iq',
            'lrc-ir',
            'lt',
            'lt-lt',
            'lu',
            'lu-cd',
            'luo',
            'luo-ke',
            'luy',
            'luy-ke',
            'lv',
            'lv-lv',
            'mai',
            'mai-in',
            'mas',
            'mas-ke',
            'mas-tz',
            'mdf',
            'mdf-ru',
            'mer',
            'mer-ke',
            'mfe',
            'mfe-mu',
            'mg',
            'mg-mg',
            'mgh',
            'mgh-mz',
            'mgo',
            'mgo-cm',
            'mh',
            'mi',
            'mi-nz',
            'mk',
            'mk-mk',
            'ml',
            'ml-in',
            'mn',
            'mn-mn',
            'mni',
            'mni-in',
            'mr',
            'mr-in',
            'ms',
            'ms-bn',
            'ms-id',
            'ms-my',
            'ms-sg',
            'mt',
            'mt-mt',
            'mua',
            'mua-cm',
            'my',
            'my-mm',
            'mzn',
            'mzn-ir',
            'na',
            'naq',
            'naq-na',
            'nb',
            'nb-no',
            'nb-sj',
            'nd',
            'nd-zw',
            'nds',
            'nds-de',
            'nds-nl',
            'ne',
            'ne-in',
            'ne-np',
            'ng',
            'nl',
            'nl-aw',
            'nl-be',
            'nl-bq',
            'nl-ch',
            'nl-cw',
            'nl-lu',
            'nl-nl',
            'nl-sr',
            'nl-sx',
            'nmg',
            'nmg-cm',
            'nn',
            'nn-no',
            'nnh',
            'nnh-cm',
            'no',
            'no-no',
            'nqo',
            'nqo-gn',
            'nr',
            'nso',
            'nso-za',
            'nus',
            'nus-ss',
            'nv',
            'ny',
            'nyn',
            'nyn-ug',
            'oc',
            'oc-es',
            'oc-fr',
            'oj',
            'om',
            'om-et',
            'om-ke',
            'or',
            'or-in',
            'os',
            'os-ge',
            'os-ru',
            'pa',
            'pa-in',
            'pa-pk',
            'pcm',
            'pcm-ng',
            'pi',
            'pis',
            'pis-sb',
            'pl',
            'pl-pl',
            'prg',
            'prg-001',
            'ps',
            'ps-af',
            'ps-pk',
            'pt',
            'pt-ao',
            'pt-br',
            'pt-ch',
            'pt-cv',
            'pt-gq',
            'pt-gw',
            'pt-lu',
            'pt-mo',
            'pt-mz',
            'pt-pt',
            'pt-st',
            'pt-tl',
            'qu',
            'qu-bo',
            'qu-ec',
            'qu-pe',
            'raj',
            'raj-in',
            'rm',
            'rm-ch',
            'rn',
            'rn-bi',
            'ro',
            'ro-md',
            'ro-ro',
            'rof',
            'rof-tz',
            'ru',
            'ru-by',
            'ru-kg',
            'ru-kz',
            'ru-md',
            'ru-ru',
            'ru-ua',
            'rw',
            'rw-rw',
            'rwk',
            'rwk-tz',
            'sa',
            'sa-in',
            'sah',
            'sah-ru',
            'saq',
            'saq-ke',
            'sat',
            'sat-in',
            'sbp',
            'sbp-tz',
            'sc',
            'sc-it',
            'sd',
            'sd-in',
            'sd-pk',
            'se',
            'se-fi',
            'se-no',
            'se-se',
            'seh',
            'seh-mz',
            'ses',
            'ses-ml',
            'sg',
            'sg-cf',
            'shi',
            'shi-ma',
            'si',
            'si-lk',
            'sk',
            'sk-sk',
            'sl',
            'sl-si',
            'sm',
            'smn',
            'smn-fi',
            'sms',
            'sms-fi',
            'sn',
            'sn-zw',
            'so',
            'so-dj',
            'so-et',
            'so-ke',
            'so-so',
            'sq',
            'sq-al',
            'sq-mk',
            'sq-xk',
            'sr',
            'sr-ba',
            'sr-cs',
            'sr-me',
            'sr-rs',
            'sr-xk',
            'ss',
            'st',
            'st-ls',
            'st-za',
            'su',
            'su-id',
            'sv',
            'sv-ax',
            'sv-fi',
            'sv-se',
            'sw',
            'sw-cd',
            'sw-ke',
            'sw-tz',
            'sw-ug',
            'sy',
            'syr',
            'syr-iq',
            'syr-sy',
            'szl',
            'szl-pl',
            'ta',
            'ta-in',
            'ta-lk',
            'ta-my',
            'ta-sg',
            'te',
            'te-in',
            'teo',
            'teo-ke',
            'teo-ug',
            'tg',
            'tg-tj',
            'th',
            'th-th',
            'ti',
            'ti-er',
            'ti-et',
            'tk',
            'tk-tm',
            'tl',
            'tn',
            'tn-bw',
            'tn-za',
            'to',
            'to-to',
            'tok',
            'tok-001',
            'tr',
            'tr-cy',
            'tr-tr',
            'ts',
            'tt',
            'tt-ru',
            'tw',
            'twq',
            'twq-ne',
            'ty',
            'tzm',
            'tzm-ma',
            'ug',
            'ug-cn',
            'uk',
            'uk-ua',
            'ur',
            'ur-in',
            'ur-pk',
            'uz',
            'uz-af',
            'uz-uz',
            'vai',
            'vai-lr',
            've',
            'vec',
            'vec-it',
            'vi',
            'vi-vn',
            'vmw',
            'vmw-mz',
            'vo',
            'vo-001',
            'vun',
            'vun-tz',
            'wa',
            'wae',
            'wae-ch',
            'wo',
            'wo-sn',
            'xh',
            'xh-za',
            'xnr',
            'xnr-in',
            'xog',
            'xog-ug',
            'yav',
            'yav-cm',
            'yi',
            'yi-001',
            'yi-ua',
            'yo',
            'yo-bj',
            'yo-ng',
            'yrl',
            'yrl-br',
            'yrl-co',
            'yrl-ve',
            'yue',
            'yue-cn',
            'yue-hk',
            'yue-mo',
            'za',
            'za-cn',
            'zgh',
            'zgh-ma',
            'zh',
            'zh-cn',
            'zh-hans',
            'zh-hant',
            'zh-hk',
            'zh-mo',
            'zh-my',
            'zh-sg',
            'zh-tw',
            'zu',
            'zu-za',
          ])
          .meta({
            description:
              'The explicitly defined ISO 639 language code of the page. If null, the page will default to the language of the Domain.',
            examples: [null],
          }),
        layoutSections: z
          .record(z.string(), LayoutSectionSchema)
          .meta({
            description: 'A structure detailing the layout sections of the page.',
            examples: [null],
          }),
        linkRelCanonicalUrl: z
          .string()
          .meta({
            description:
              'Optional override to set the URL to be used in the rel=canonical link tag on the page.',
            examples: [null],
          }),
        mabExperimentId: z
          .string()
          .meta({
            description:
              'The ID of the MAB test (or dynamic test) associated with this page, if applicable',
            examples: [null],
          }),
        metaDescription: z
          .string()
          .meta({
            description: 'A description that goes in <meta> tag on the page.',
            examples: [null],
          }),
        name: z.string().meta({ description: 'The internal name of the page.', examples: [null] }),
        pageExpiryDate: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The date at which this page should expire and begin redirecting to another url or page.',
            examples: [null],
          }),
        pageExpiryEnabled: z
          .boolean()
          .meta({
            description:
              'Boolean describing if the page expiration feature is enabled for this page',
            examples: [null],
          }),
        pageExpiryRedirectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              "The ID of another page this page's url should redirect to once this page expires. Should only set this or pageExpiryRedirectUrl.",
            examples: [null],
          }),
        pageExpiryRedirectUrl: z
          .string()
          .meta({
            description:
              "The URL this page's url should redirect to once this page expires. Should only set this or pageExpiryRedirectId.",
            examples: [null],
          }),
        pageRedirected: z
          .boolean()
          .meta({
            description:
              'A generated Boolean describing whether or not this page is currently expired and being redirected.',
            examples: [null],
          }),
        password: z
          .string()
          .meta({
            description:
              'Set this to create a password protected page. Entering the password will be required to view the page.',
            examples: [null],
          }),
        publicAccessRules: z
          .array(PublicAccessRuleSchema)
          .meta({
            description: 'Rules for require member registration to access private content.',
            examples: [null],
          }),
        publicAccessRulesEnabled: z
          .boolean()
          .meta({
            description: 'Boolean to determine whether or not to respect publicAccessRules.',
            examples: [null],
          }),
        publishDate: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The date (ISO8601 format) the page is to be published at.',
            examples: [null],
          }),
        publishImmediately: z
          .boolean()
          .meta({
            description:
              'Set this to true if you want to be published immediately when the schedule publish endpoint is called, and to ignore the publish_date setting.',
            examples: [null],
          }),
        slug: z
          .string()
          .meta({
            description:
              'The path of the this page. This field is appended to the domain to construct the url of this page.',
            examples: [null],
          }),
        state: z
          .string()
          .max(25)
          .meta({
            description: 'An ENUM descibing the current state of this page.',
            examples: [null],
          }),
        subcategory: z
          .string()
          .meta({
            description:
              'Details the type of page this is. Should always be landing_page or site_page',
            examples: [null],
          }),
        templatePath: z
          .string()
          .meta({
            description: 'String detailing the path of the template used for this page.',
            examples: [null],
          }),
        themeSettingsValues: z
          .record(z.string(), z.object({}).meta({ examples: [null] }))
          .meta({
            description: 'A collection of settings specific to the theme applied to the page.',
            examples: [null],
          }),
        translatedFromId: z
          .string()
          .meta({
            description: 'ID of the primary page this object was translated from.',
            examples: [null],
          }),
        translations: z
          .record(z.string(), ContentLanguageVariationSchema)
          .meta({
            description:
              'A map of translations for the page, each associated with a specific language variation.',
            examples: [null],
          }),
        updated: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The timestamp indicating when the page was last updated.',
            examples: [null],
          }),
        updatedById: z
          .string()
          .meta({ description: 'The ID of the user that updated this page.', examples: [null] }),
        url: z
          .string()
          .meta({
            description: 'A generated field representing the URL of this page.',
            examples: [null],
          }),
        useFeaturedImage: z
          .boolean()
          .meta({
            description: 'Boolean to determine if this page should use a featuredImage.',
            examples: [null],
          }),
        widgetContainers: z
          .record(z.string(), z.object({}).meta({ examples: [null] }))
          .meta({
            description:
              'A data structure containing the data for all the modules inside the containers for this page. This will only be populated if the page has widget containers.',
            examples: [null],
          }),
        widgets: z
          .record(z.string(), z.object({}).meta({ examples: [null] }))
          .meta({
            description: 'A data structure containing the data for all the modules for this page.',
            examples: [null],
          }),
      }),
    )
    .output(PageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCmsPages202609LandingPagesObjectIdDraft: t.procedure
    .input(z.object({ objectId: z.string().meta({ examples: [null] }) }))
    .output(PageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCmsPages202609LandingPagesObjectIdDraft: t.procedure
    .input(
      z.object({
        objectId: z.string().meta({ examples: [null] }),
        abStatus: z
          .enum([
            'automated_loser_variant',
            'automated_master',
            'automated_variant',
            'loser_variant',
            'mab_master',
            'mab_variant',
            'master',
            'variant',
          ])
          .meta({
            description: 'The status of the AB test associated with this page, if applicable',
            examples: [null],
          }),
        abTestId: z
          .string()
          .meta({
            description: 'The ID of the AB test associated with this page, if applicable',
            examples: [null],
          }),
        archivedAt: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The timestamp when this page was deleted.', examples: [null] }),
        archivedInDashboard: z
          .boolean()
          .meta({
            description:
              'If True, the page will not show up in your dashboard, although the page could still be live.',
            examples: [null],
          }),
        attachedStylesheets: z
          .array(
            z
              .record(z.string(), z.object({}).meta({ examples: [null] }))
              .meta({ examples: [null] }),
          )
          .meta({
            description:
              'List of stylesheets to attach to this page. These stylesheets are attached to just this page. Order of precedence is bottom to top, just like in the HTML.',
            examples: [null],
          }),
        authorName: z
          .string()
          .meta({ description: 'The name of the user that updated this page.', examples: [null] }),
        campaign: z
          .string()
          .meta({
            description: 'The GUID of the marketing campaign this page is a part of.',
            examples: [null],
          }),
        categoryId: z
          .int32()
          .meta({
            description: 'ID of the type of object this is. Should always .',
            examples: [null],
          }),
        contentGroupId: z
          .string()
          .meta({
            description:
              'Required when creating or cloning blog posts. The unique identifier for the content group associated with the blog. ',
            examples: [null],
          }),
        contentTypeCategory: z
          .enum([
            '0',
            '1',
            '10',
            '11',
            '12',
            '13',
            '14',
            '15',
            '16',
            '17',
            '18',
            '19',
            '2',
            '20',
            '21',
            '22',
            '3',
            '4',
            '5',
            '6',
            '7',
            '8',
            '9',
          ])
          .meta({
            description:
              'An ENUM descibing the type of this object. Should be either LANDING_PAGE or SITE_PAGE.',
            examples: [null],
          }),
        created: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The timestamp indicating when the page was created.',
            examples: [null],
          }),
        createdById: z
          .string()
          .meta({ description: 'The ID of the user that created this page.', examples: [null] }),
        currentState: z
          .enum([
            'AGENT_GENERATED',
            'AUTOMATED',
            'AUTOMATED_AB',
            'AUTOMATED_AB_VARIANT',
            'AUTOMATED_DRAFT',
            'AUTOMATED_DRAFT_AB',
            'AUTOMATED_DRAFT_ABVARIANT',
            'AUTOMATED_FOR_FORM',
            'AUTOMATED_FOR_FORM_BUFFER',
            'AUTOMATED_FOR_FORM_DRAFT',
            'AUTOMATED_FOR_FORM_LEGACY',
            'AUTOMATED_LOSER_ABVARIANT',
            'AUTOMATED_SENDING',
            'BLOG_EMAIL_DRAFT',
            'BLOG_EMAIL_PUBLISHED',
            'DRAFT',
            'DRAFT_AB',
            'DRAFT_AB_VARIANT',
            'ERROR',
            'LOSER_AB_VARIANT',
            'PAGE_STUB',
            'PRE_PROCESSING',
            'PROCESSING',
            'PUBLISHED',
            'PUBLISHED_AB',
            'PUBLISHED_AB_VARIANT',
            'PUBLISHED_OR_SCHEDULED',
            'RSS_TO_EMAIL_DRAFT',
            'RSS_TO_EMAIL_PUBLISHED',
            'SCHEDULED',
            'SCHEDULED_AB',
            'SCHEDULED_OR_PUBLISHED',
          ])
          .meta({
            description: 'A generated ENUM descibing the current state of this page.',
            examples: [null],
          }),
        currentlyPublished: z
          .boolean()
          .meta({
            description: 'Indicates whether the page is currently published.',
            examples: [null],
          }),
        domain: z
          .string()
          .meta({
            description:
              'The domain this page will resolve to. If null, the page will default to the primary domain for this content type.',
            examples: [null],
          }),
        dynamicPageDataSourceId: z
          .string()
          .meta({
            description: 'The identifier for the data source used by the dynamic page.',
            examples: [null],
          }),
        dynamicPageDataSourceType: z
          .int32()
          .meta({
            description: 'The type of data source used by the dynamic page.',
            examples: [null],
          }),
        dynamicPageHubDbTableId: z
          .string()
          .meta({
            description: 'The ID of the HubDB table this page references, if applicable',
            examples: [null],
          }),
        enableDomainStylesheets: z
          .boolean()
          .meta({
            description:
              'Boolean to determine whether or not the styles from the template should be applied.',
            examples: [null],
          }),
        enableLayoutStylesheets: z
          .boolean()
          .meta({
            description:
              'Boolean to determine whether or not the styles from the template should be applied.',
            examples: [null],
          }),
        featuredImage: z
          .string()
          .meta({ description: 'The featuredImage of this page.', examples: [null] }),
        featuredImageAltText: z
          .string()
          .meta({ description: 'Alt Text of the featuredImage.', examples: [null] }),
        folderId: z
          .string()
          .meta({
            description:
              'The ID of the associated folder this landing page is organized under in the app dashboard.',
            examples: [null],
          }),
        footerHtml: z
          .string()
          .meta({
            description:
              'Custom HTML for embed codes, javascript that should be placed before the </body> tag of the page.',
            examples: [null],
          }),
        headHtml: z
          .string()
          .meta({
            description:
              'Custom HTML for embed codes, javascript, etc. that goes in the <head> tag of the page.',
            examples: [null],
          }),
        htmlTitle: z
          .string()
          .meta({ description: 'The html title of this page.', examples: [null] }),
        id: z.string().meta({ description: 'The unique ID of the page.', examples: [null] }),
        includeDefaultCustomCss: z
          .boolean()
          .meta({
            description:
              'Boolean to determine whether or not the Primary CSS Files should be applied.',
            examples: [null],
          }),
        language: z
          .enum([
            'aa',
            'ab',
            'ae',
            'af',
            'af-na',
            'af-za',
            'agq',
            'agq-cm',
            'ak',
            'ak-gh',
            'am',
            'am-et',
            'an',
            'ann',
            'ann-ng',
            'ar',
            'ar-001',
            'ar-ae',
            'ar-bh',
            'ar-dj',
            'ar-dz',
            'ar-eg',
            'ar-eh',
            'ar-er',
            'ar-il',
            'ar-iq',
            'ar-jo',
            'ar-km',
            'ar-kw',
            'ar-lb',
            'ar-ly',
            'ar-ma',
            'ar-mr',
            'ar-om',
            'ar-ps',
            'ar-qa',
            'ar-sa',
            'ar-sd',
            'ar-so',
            'ar-ss',
            'ar-sy',
            'ar-td',
            'ar-tn',
            'ar-ye',
            'as',
            'as-in',
            'asa',
            'asa-tz',
            'ast',
            'ast-es',
            'av',
            'ay',
            'az',
            'az-az',
            'ba',
            'bal',
            'bal-pk',
            'bas',
            'bas-cm',
            'be',
            'be-by',
            'bem',
            'bem-zm',
            'bez',
            'bez-tz',
            'bg',
            'bg-bg',
            'bgc',
            'bgc-in',
            'bho',
            'bho-in',
            'bi',
            'blo',
            'blo-bj',
            'bm',
            'bm-ml',
            'bn',
            'bn-bd',
            'bn-in',
            'bo',
            'bo-cn',
            'bo-in',
            'br',
            'br-fr',
            'brx',
            'brx-in',
            'bs',
            'bs-ba',
            'ca',
            'ca-ad',
            'ca-es',
            'ca-fr',
            'ca-it',
            'ccp',
            'ccp-bd',
            'ccp-in',
            'ce',
            'ce-ru',
            'ceb',
            'ceb-ph',
            'cgg',
            'cgg-ug',
            'ch',
            'chr',
            'chr-us',
            'ckb',
            'ckb-iq',
            'ckb-ir',
            'co',
            'cr',
            'cs',
            'cs-cz',
            'csw',
            'csw-ca',
            'cu',
            'cu-ru',
            'cv',
            'cv-ru',
            'cy',
            'cy-gb',
            'da',
            'da-dk',
            'da-gl',
            'dav',
            'dav-ke',
            'de',
            'de-at',
            'de-be',
            'de-ch',
            'de-de',
            'de-gr',
            'de-it',
            'de-li',
            'de-lu',
            'dje',
            'dje-ne',
            'doi',
            'doi-in',
            'dsb',
            'dsb-de',
            'dua',
            'dua-cm',
            'dv',
            'dyo',
            'dyo-sn',
            'dz',
            'dz-bt',
            'ebu',
            'ebu-ke',
            'ee',
            'ee-gh',
            'ee-tg',
            'el',
            'el-cy',
            'el-gr',
            'en',
            'en-001',
            'en-150',
            'en-ae',
            'en-ag',
            'en-ai',
            'en-as',
            'en-at',
            'en-au',
            'en-bb',
            'en-be',
            'en-bi',
            'en-bm',
            'en-bs',
            'en-bw',
            'en-bz',
            'en-ca',
            'en-cc',
            'en-ch',
            'en-ck',
            'en-cm',
            'en-cn',
            'en-cx',
            'en-cy',
            'en-cz',
            'en-de',
            'en-dg',
            'en-dk',
            'en-dm',
            'en-ee',
            'en-eg',
            'en-er',
            'en-es',
            'en-fi',
            'en-fj',
            'en-fk',
            'en-fm',
            'en-fr',
            'en-gb',
            'en-gd',
            'en-gg',
            'en-gh',
            'en-gi',
            'en-gm',
            'en-gs',
            'en-gu',
            'en-gy',
            'en-hk',
            'en-hu',
            'en-id',
            'en-ie',
            'en-il',
            'en-im',
            'en-in',
            'en-io',
            'en-it',
            'en-je',
            'en-jm',
            'en-ke',
            'en-ki',
            'en-kn',
            'en-ky',
            'en-lc',
            'en-lr',
            'en-ls',
            'en-lu',
            'en-mg',
            'en-mh',
            'en-mo',
            'en-mp',
            'en-ms',
            'en-mt',
            'en-mu',
            'en-mv',
            'en-mw',
            'en-mx',
            'en-my',
            'en-na',
            'en-nf',
            'en-ng',
            'en-nl',
            'en-no',
            'en-nr',
            'en-nu',
            'en-nz',
            'en-pg',
            'en-ph',
            'en-pk',
            'en-pl',
            'en-pn',
            'en-pr',
            'en-pt',
            'en-pw',
            'en-ro',
            'en-rw',
            'en-sb',
            'en-sc',
            'en-sd',
            'en-se',
            'en-sg',
            'en-sh',
            'en-si',
            'en-sk',
            'en-sl',
            'en-ss',
            'en-sx',
            'en-sz',
            'en-tc',
            'en-th',
            'en-tk',
            'en-tn',
            'en-to',
            'en-tt',
            'en-tv',
            'en-tz',
            'en-ug',
            'en-um',
            'en-us',
            'en-vc',
            'en-vg',
            'en-vi',
            'en-vn',
            'en-vu',
            'en-ws',
            'en-za',
            'en-zm',
            'en-zw',
            'eo',
            'eo-001',
            'es',
            'es-419',
            'es-ar',
            'es-bo',
            'es-br',
            'es-bz',
            'es-cl',
            'es-co',
            'es-cr',
            'es-cu',
            'es-do',
            'es-ea',
            'es-ec',
            'es-es',
            'es-gq',
            'es-gt',
            'es-hn',
            'es-ic',
            'es-mx',
            'es-ni',
            'es-pa',
            'es-pe',
            'es-ph',
            'es-pr',
            'es-py',
            'es-sv',
            'es-us',
            'es-uy',
            'es-ve',
            'et',
            'et-ee',
            'eu',
            'eu-es',
            'ewo',
            'ewo-cm',
            'fa',
            'fa-af',
            'fa-ir',
            'ff',
            'ff-bf',
            'ff-cm',
            'ff-gh',
            'ff-gm',
            'ff-gn',
            'ff-gw',
            'ff-lr',
            'ff-mr',
            'ff-ne',
            'ff-ng',
            'ff-sl',
            'ff-sn',
            'fi',
            'fi-fi',
            'fil',
            'fil-ph',
            'fj',
            'fo',
            'fo-dk',
            'fo-fo',
            'fr',
            'fr-be',
            'fr-bf',
            'fr-bi',
            'fr-bj',
            'fr-bl',
            'fr-ca',
            'fr-cd',
            'fr-cf',
            'fr-cg',
            'fr-ch',
            'fr-ci',
            'fr-cm',
            'fr-dj',
            'fr-dz',
            'fr-fr',
            'fr-ga',
            'fr-gf',
            'fr-gn',
            'fr-gp',
            'fr-gq',
            'fr-ht',
            'fr-km',
            'fr-lu',
            'fr-ma',
            'fr-mc',
            'fr-mf',
            'fr-mg',
            'fr-ml',
            'fr-mq',
            'fr-mr',
            'fr-mu',
            'fr-nc',
            'fr-ne',
            'fr-pf',
            'fr-pm',
            'fr-re',
            'fr-rw',
            'fr-sc',
            'fr-sn',
            'fr-sy',
            'fr-td',
            'fr-tg',
            'fr-tn',
            'fr-vu',
            'fr-wf',
            'fr-yt',
            'frr',
            'frr-de',
            'fur',
            'fur-it',
            'fy',
            'fy-nl',
            'ga',
            'ga-gb',
            'ga-ie',
            'gaa',
            'gaa-gh',
            'gd',
            'gd-gb',
            'gl',
            'gl-es',
            'gn',
            'gsw',
            'gsw-ch',
            'gsw-fr',
            'gsw-li',
            'gu',
            'gu-in',
            'guz',
            'guz-ke',
            'gv',
            'gv-im',
            'ha',
            'ha-gh',
            'ha-ne',
            'ha-ng',
            'haw',
            'haw-us',
            'he',
            'he-il',
            'hi',
            'hi-in',
            'hmn',
            'ho',
            'hr',
            'hr-ba',
            'hr-hr',
            'hsb',
            'hsb-de',
            'ht',
            'ht-ht',
            'hu',
            'hu-hu',
            'hy',
            'hy-am',
            'hz',
            'ia',
            'ia-001',
            'id',
            'id-id',
            'ie',
            'ie-ee',
            'ig',
            'ig-ng',
            'ii',
            'ii-cn',
            'ik',
            'io',
            'is',
            'is-is',
            'it',
            'it-ch',
            'it-it',
            'it-sm',
            'it-va',
            'iu',
            'ja',
            'ja-jp',
            'jgo',
            'jgo-cm',
            'jmc',
            'jmc-tz',
            'jv',
            'jv-id',
            'ka',
            'ka-ge',
            'kab',
            'kab-dz',
            'kam',
            'kam-ke',
            'kar',
            'kde',
            'kde-tz',
            'kea',
            'kea-cv',
            'kg',
            'kgp',
            'kgp-br',
            'kh',
            'khq',
            'khq-ml',
            'ki',
            'ki-ke',
            'kj',
            'kk',
            'kk-kz',
            'kkj',
            'kkj-cm',
            'kl',
            'kl-gl',
            'kln',
            'kln-ke',
            'km',
            'km-kh',
            'kn',
            'kn-in',
            'ko',
            'ko-cn',
            'ko-kp',
            'ko-kr',
            'kok',
            'kok-in',
            'kr',
            'ks',
            'ks-in',
            'ksb',
            'ksb-tz',
            'ksf',
            'ksf-cm',
            'ksh',
            'ksh-de',
            'ku',
            'ku-tr',
            'kv',
            'kw',
            'kw-gb',
            'kxv',
            'kxv-in',
            'ky',
            'ky-kg',
            'la',
            'lag',
            'lag-tz',
            'lb',
            'lb-lu',
            'lg',
            'lg-ug',
            'li',
            'lij',
            'lij-it',
            'lkt',
            'lkt-us',
            'lmo',
            'lmo-it',
            'ln',
            'ln-ao',
            'ln-cd',
            'ln-cf',
            'ln-cg',
            'lo',
            'lo-la',
            'lrc',
            'lrc-iq',
            'lrc-ir',
            'lt',
            'lt-lt',
            'lu',
            'lu-cd',
            'luo',
            'luo-ke',
            'luy',
            'luy-ke',
            'lv',
            'lv-lv',
            'mai',
            'mai-in',
            'mas',
            'mas-ke',
            'mas-tz',
            'mdf',
            'mdf-ru',
            'mer',
            'mer-ke',
            'mfe',
            'mfe-mu',
            'mg',
            'mg-mg',
            'mgh',
            'mgh-mz',
            'mgo',
            'mgo-cm',
            'mh',
            'mi',
            'mi-nz',
            'mk',
            'mk-mk',
            'ml',
            'ml-in',
            'mn',
            'mn-mn',
            'mni',
            'mni-in',
            'mr',
            'mr-in',
            'ms',
            'ms-bn',
            'ms-id',
            'ms-my',
            'ms-sg',
            'mt',
            'mt-mt',
            'mua',
            'mua-cm',
            'my',
            'my-mm',
            'mzn',
            'mzn-ir',
            'na',
            'naq',
            'naq-na',
            'nb',
            'nb-no',
            'nb-sj',
            'nd',
            'nd-zw',
            'nds',
            'nds-de',
            'nds-nl',
            'ne',
            'ne-in',
            'ne-np',
            'ng',
            'nl',
            'nl-aw',
            'nl-be',
            'nl-bq',
            'nl-ch',
            'nl-cw',
            'nl-lu',
            'nl-nl',
            'nl-sr',
            'nl-sx',
            'nmg',
            'nmg-cm',
            'nn',
            'nn-no',
            'nnh',
            'nnh-cm',
            'no',
            'no-no',
            'nqo',
            'nqo-gn',
            'nr',
            'nso',
            'nso-za',
            'nus',
            'nus-ss',
            'nv',
            'ny',
            'nyn',
            'nyn-ug',
            'oc',
            'oc-es',
            'oc-fr',
            'oj',
            'om',
            'om-et',
            'om-ke',
            'or',
            'or-in',
            'os',
            'os-ge',
            'os-ru',
            'pa',
            'pa-in',
            'pa-pk',
            'pcm',
            'pcm-ng',
            'pi',
            'pis',
            'pis-sb',
            'pl',
            'pl-pl',
            'prg',
            'prg-001',
            'ps',
            'ps-af',
            'ps-pk',
            'pt',
            'pt-ao',
            'pt-br',
            'pt-ch',
            'pt-cv',
            'pt-gq',
            'pt-gw',
            'pt-lu',
            'pt-mo',
            'pt-mz',
            'pt-pt',
            'pt-st',
            'pt-tl',
            'qu',
            'qu-bo',
            'qu-ec',
            'qu-pe',
            'raj',
            'raj-in',
            'rm',
            'rm-ch',
            'rn',
            'rn-bi',
            'ro',
            'ro-md',
            'ro-ro',
            'rof',
            'rof-tz',
            'ru',
            'ru-by',
            'ru-kg',
            'ru-kz',
            'ru-md',
            'ru-ru',
            'ru-ua',
            'rw',
            'rw-rw',
            'rwk',
            'rwk-tz',
            'sa',
            'sa-in',
            'sah',
            'sah-ru',
            'saq',
            'saq-ke',
            'sat',
            'sat-in',
            'sbp',
            'sbp-tz',
            'sc',
            'sc-it',
            'sd',
            'sd-in',
            'sd-pk',
            'se',
            'se-fi',
            'se-no',
            'se-se',
            'seh',
            'seh-mz',
            'ses',
            'ses-ml',
            'sg',
            'sg-cf',
            'shi',
            'shi-ma',
            'si',
            'si-lk',
            'sk',
            'sk-sk',
            'sl',
            'sl-si',
            'sm',
            'smn',
            'smn-fi',
            'sms',
            'sms-fi',
            'sn',
            'sn-zw',
            'so',
            'so-dj',
            'so-et',
            'so-ke',
            'so-so',
            'sq',
            'sq-al',
            'sq-mk',
            'sq-xk',
            'sr',
            'sr-ba',
            'sr-cs',
            'sr-me',
            'sr-rs',
            'sr-xk',
            'ss',
            'st',
            'st-ls',
            'st-za',
            'su',
            'su-id',
            'sv',
            'sv-ax',
            'sv-fi',
            'sv-se',
            'sw',
            'sw-cd',
            'sw-ke',
            'sw-tz',
            'sw-ug',
            'sy',
            'syr',
            'syr-iq',
            'syr-sy',
            'szl',
            'szl-pl',
            'ta',
            'ta-in',
            'ta-lk',
            'ta-my',
            'ta-sg',
            'te',
            'te-in',
            'teo',
            'teo-ke',
            'teo-ug',
            'tg',
            'tg-tj',
            'th',
            'th-th',
            'ti',
            'ti-er',
            'ti-et',
            'tk',
            'tk-tm',
            'tl',
            'tn',
            'tn-bw',
            'tn-za',
            'to',
            'to-to',
            'tok',
            'tok-001',
            'tr',
            'tr-cy',
            'tr-tr',
            'ts',
            'tt',
            'tt-ru',
            'tw',
            'twq',
            'twq-ne',
            'ty',
            'tzm',
            'tzm-ma',
            'ug',
            'ug-cn',
            'uk',
            'uk-ua',
            'ur',
            'ur-in',
            'ur-pk',
            'uz',
            'uz-af',
            'uz-uz',
            'vai',
            'vai-lr',
            've',
            'vec',
            'vec-it',
            'vi',
            'vi-vn',
            'vmw',
            'vmw-mz',
            'vo',
            'vo-001',
            'vun',
            'vun-tz',
            'wa',
            'wae',
            'wae-ch',
            'wo',
            'wo-sn',
            'xh',
            'xh-za',
            'xnr',
            'xnr-in',
            'xog',
            'xog-ug',
            'yav',
            'yav-cm',
            'yi',
            'yi-001',
            'yi-ua',
            'yo',
            'yo-bj',
            'yo-ng',
            'yrl',
            'yrl-br',
            'yrl-co',
            'yrl-ve',
            'yue',
            'yue-cn',
            'yue-hk',
            'yue-mo',
            'za',
            'za-cn',
            'zgh',
            'zgh-ma',
            'zh',
            'zh-cn',
            'zh-hans',
            'zh-hant',
            'zh-hk',
            'zh-mo',
            'zh-my',
            'zh-sg',
            'zh-tw',
            'zu',
            'zu-za',
          ])
          .meta({
            description:
              'The explicitly defined ISO 639 language code of the page. If null, the page will default to the language of the Domain.',
            examples: [null],
          }),
        layoutSections: z
          .record(z.string(), LayoutSectionSchema)
          .meta({
            description: 'A structure detailing the layout sections of the page.',
            examples: [null],
          }),
        linkRelCanonicalUrl: z
          .string()
          .meta({
            description:
              'Optional override to set the URL to be used in the rel=canonical link tag on the page.',
            examples: [null],
          }),
        mabExperimentId: z
          .string()
          .meta({
            description:
              'The ID of the MAB test (or dynamic test) associated with this page, if applicable',
            examples: [null],
          }),
        metaDescription: z
          .string()
          .meta({
            description: 'A description that goes in <meta> tag on the page.',
            examples: [null],
          }),
        name: z.string().meta({ description: 'The internal name of the page.', examples: [null] }),
        pageExpiryDate: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The date at which this page should expire and begin redirecting to another url or page.',
            examples: [null],
          }),
        pageExpiryEnabled: z
          .boolean()
          .meta({
            description:
              'Boolean describing if the page expiration feature is enabled for this page',
            examples: [null],
          }),
        pageExpiryRedirectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              "The ID of another page this page's url should redirect to once this page expires. Should only set this or pageExpiryRedirectUrl.",
            examples: [null],
          }),
        pageExpiryRedirectUrl: z
          .string()
          .meta({
            description:
              "The URL this page's url should redirect to once this page expires. Should only set this or pageExpiryRedirectId.",
            examples: [null],
          }),
        pageRedirected: z
          .boolean()
          .meta({
            description:
              'A generated Boolean describing whether or not this page is currently expired and being redirected.',
            examples: [null],
          }),
        password: z
          .string()
          .meta({
            description:
              'Set this to create a password protected page. Entering the password will be required to view the page.',
            examples: [null],
          }),
        publicAccessRules: z
          .array(PublicAccessRuleSchema)
          .meta({
            description: 'Rules for require member registration to access private content.',
            examples: [null],
          }),
        publicAccessRulesEnabled: z
          .boolean()
          .meta({
            description: 'Boolean to determine whether or not to respect publicAccessRules.',
            examples: [null],
          }),
        publishDate: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The date (ISO8601 format) the page is to be published at.',
            examples: [null],
          }),
        publishImmediately: z
          .boolean()
          .meta({
            description:
              'Set this to true if you want to be published immediately when the schedule publish endpoint is called, and to ignore the publish_date setting.',
            examples: [null],
          }),
        slug: z
          .string()
          .meta({
            description:
              'The path of the this page. This field is appended to the domain to construct the url of this page.',
            examples: [null],
          }),
        state: z
          .string()
          .max(25)
          .meta({
            description: 'An ENUM descibing the current state of this page.',
            examples: [null],
          }),
        subcategory: z
          .string()
          .meta({
            description:
              'Details the type of page this is. Should always be landing_page or site_page',
            examples: [null],
          }),
        templatePath: z
          .string()
          .meta({
            description: 'String detailing the path of the template used for this page.',
            examples: [null],
          }),
        themeSettingsValues: z
          .record(z.string(), z.object({}).meta({ examples: [null] }))
          .meta({
            description: 'A collection of settings specific to the theme applied to the page.',
            examples: [null],
          }),
        translatedFromId: z
          .string()
          .meta({
            description: 'ID of the primary page this object was translated from.',
            examples: [null],
          }),
        translations: z
          .record(z.string(), ContentLanguageVariationSchema)
          .meta({
            description:
              'A map of translations for the page, each associated with a specific language variation.',
            examples: [null],
          }),
        updated: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The timestamp indicating when the page was last updated.',
            examples: [null],
          }),
        updatedById: z
          .string()
          .meta({ description: 'The ID of the user that updated this page.', examples: [null] }),
        url: z
          .string()
          .meta({
            description: 'A generated field representing the URL of this page.',
            examples: [null],
          }),
        useFeaturedImage: z
          .boolean()
          .meta({
            description: 'Boolean to determine if this page should use a featuredImage.',
            examples: [null],
          }),
        widgetContainers: z
          .record(z.string(), z.object({}).meta({ examples: [null] }))
          .meta({
            description:
              'A data structure containing the data for all the modules inside the containers for this page. This will only be populated if the page has widget containers.',
            examples: [null],
          }),
        widgets: z
          .record(z.string(), z.object({}).meta({ examples: [null] }))
          .meta({
            description: 'A data structure containing the data for all the modules for this page.',
            examples: [null],
          }),
      }),
    )
    .output(PageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsPages202609LandingPagesObjectIdDraftPushLive: t.procedure
    .input(z.object({ objectId: z.string().meta({ examples: [null] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsPages202609LandingPagesObjectIdDraftReset: t.procedure
    .input(z.object({ objectId: z.string().meta({ examples: [null] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCmsPages202609LandingPagesObjectIdRevisions: t.procedure
    .input(
      z.object({
        objectId: z.string().meta({ examples: [null] }),
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        before: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(CollectionResponseWithTotalPageVersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCmsPages202609LandingPagesObjectIdRevisionsRevisionId: t.procedure
    .input(
      z.object({
        objectId: z.string().meta({ examples: [null] }),
        revisionId: z.string().meta({ examples: [null] }),
      }),
    )
    .output(PageVersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsPages202609LandingPagesObjectIdRevisionsRevisionIdRestore: t.procedure
    .input(
      z.object({
        objectId: z.string().meta({ examples: [null] }),
        revisionId: z.string().meta({ examples: [null] }),
      }),
    )
    .output(PageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsPages202609LandingPagesObjectIdRevisionsRevisionIdRestoreToDraft: t.procedure
    .input(
      z.object({
        objectId: z.string().meta({ examples: [null] }),
        revisionId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    )
    .output(PageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCmsPages202609SitePages: t.procedure
    .input(
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        archived: z
          .boolean()
          .meta({ examples: [null] })
          .exactOptional(),
        createdAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        createdAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        createdBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
        property: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        sort: z
          .array(z.string().meta({ examples: [null] }))
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        updatedBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(CollectionResponseWithTotalPageForwardPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsPages202609SitePages: t.procedure
    .input(PageSchema)
    .output(PageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsPages202609SitePagesAbTestCreateVariation: t.procedure
    .input(AbTestCreateRequestVNextSchema)
    .output(PageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsPages202609SitePagesAbTestEnd: t.procedure
    .input(AbTestEndRequestVNextSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsPages202609SitePagesAbTestRerun: t.procedure
    .input(AbTestRerunRequestVNextSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsPages202609SitePagesBatchArchive: t.procedure
    .input(BatchInputStringSchema)
    .output(BatchResponsePageWithErrorsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsPages202609SitePagesBatchCreate: t.procedure
    .input(BatchInputPageSchema)
    .output(BatchResponsePageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsPages202609SitePagesBatchRead: t.procedure
    .input(
      z.object({
        archived: z
          .boolean()
          .meta({ examples: [null] })
          .exactOptional(),
        inputs: z
          .array(z.string().meta({ examples: [null] }))
          .meta({ description: 'Strings to input.', examples: [null] }),
      }),
    )
    .output(BatchResponsePageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsPages202609SitePagesBatchUpdate: t.procedure
    .input(
      z.object({
        archived: z
          .boolean()
          .meta({ examples: [null] })
          .exactOptional(),
        inputs: z
          .array(z.object({}).meta({ examples: [null] }))
          .meta({ description: 'JSON nodes to input.', examples: [null] }),
      }),
    )
    .output(BatchResponsePageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsPages202609SitePagesClone: t.procedure
    .input(ContentCloneRequestVNextSchema)
    .output(PageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsPages202609SitePagesMultiLanguageAttachToLangGroup: t.procedure
    .input(AttachToLangPrimaryRequestVNextSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsPages202609SitePagesMultiLanguageCreateLanguageVariation: t.procedure
    .input(ContentLanguageCloneRequestVNextSchema)
    .output(PageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsPages202609SitePagesMultiLanguageDetachFromLangGroup: t.procedure
    .input(DetachFromLangGroupRequestVNextSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCmsPages202609SitePagesMultiLanguageSetNewLangPrimary: t.procedure
    .input(SetNewLanguagePrimaryRequestVNextSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsPages202609SitePagesMultiLanguageUpdateLanguages: t.procedure
    .input(UpdateLanguagesRequestVNextSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsPages202609SitePagesSchedule: t.procedure
    .input(ContentScheduleRequestVNextSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCmsPages202609SitePagesObjectId: t.procedure
    .input(
      z.object({
        objectId: z.string().meta({ examples: [null] }),
        archived: z
          .boolean()
          .meta({ examples: [null] })
          .exactOptional(),
        property: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(PageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCmsPages202609SitePagesObjectId: t.procedure
    .input(
      z.object({
        objectId: z.string().meta({ examples: [null] }),
        archived: z
          .boolean()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCmsPages202609SitePagesObjectId: t.procedure
    .input(
      z.object({
        objectId: z.string().meta({ examples: [null] }),
        archived: z
          .boolean()
          .meta({ examples: [null] })
          .exactOptional(),
        abStatus: z
          .enum([
            'automated_loser_variant',
            'automated_master',
            'automated_variant',
            'loser_variant',
            'mab_master',
            'mab_variant',
            'master',
            'variant',
          ])
          .meta({
            description: 'The status of the AB test associated with this page, if applicable',
            examples: [null],
          }),
        abTestId: z
          .string()
          .meta({
            description: 'The ID of the AB test associated with this page, if applicable',
            examples: [null],
          }),
        archivedAt: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The timestamp when this page was deleted.', examples: [null] }),
        archivedInDashboard: z
          .boolean()
          .meta({
            description:
              'If True, the page will not show up in your dashboard, although the page could still be live.',
            examples: [null],
          }),
        attachedStylesheets: z
          .array(
            z
              .record(z.string(), z.object({}).meta({ examples: [null] }))
              .meta({ examples: [null] }),
          )
          .meta({
            description:
              'List of stylesheets to attach to this page. These stylesheets are attached to just this page. Order of precedence is bottom to top, just like in the HTML.',
            examples: [null],
          }),
        authorName: z
          .string()
          .meta({ description: 'The name of the user that updated this page.', examples: [null] }),
        campaign: z
          .string()
          .meta({
            description: 'The GUID of the marketing campaign this page is a part of.',
            examples: [null],
          }),
        categoryId: z
          .int32()
          .meta({
            description: 'ID of the type of object this is. Should always .',
            examples: [null],
          }),
        contentGroupId: z
          .string()
          .meta({
            description:
              'Required when creating or cloning blog posts. The unique identifier for the content group associated with the blog. ',
            examples: [null],
          }),
        contentTypeCategory: z
          .enum([
            '0',
            '1',
            '10',
            '11',
            '12',
            '13',
            '14',
            '15',
            '16',
            '17',
            '18',
            '19',
            '2',
            '20',
            '21',
            '22',
            '3',
            '4',
            '5',
            '6',
            '7',
            '8',
            '9',
          ])
          .meta({
            description:
              'An ENUM descibing the type of this object. Should be either LANDING_PAGE or SITE_PAGE.',
            examples: [null],
          }),
        created: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The timestamp indicating when the page was created.',
            examples: [null],
          }),
        createdById: z
          .string()
          .meta({ description: 'The ID of the user that created this page.', examples: [null] }),
        currentState: z
          .enum([
            'AGENT_GENERATED',
            'AUTOMATED',
            'AUTOMATED_AB',
            'AUTOMATED_AB_VARIANT',
            'AUTOMATED_DRAFT',
            'AUTOMATED_DRAFT_AB',
            'AUTOMATED_DRAFT_ABVARIANT',
            'AUTOMATED_FOR_FORM',
            'AUTOMATED_FOR_FORM_BUFFER',
            'AUTOMATED_FOR_FORM_DRAFT',
            'AUTOMATED_FOR_FORM_LEGACY',
            'AUTOMATED_LOSER_ABVARIANT',
            'AUTOMATED_SENDING',
            'BLOG_EMAIL_DRAFT',
            'BLOG_EMAIL_PUBLISHED',
            'DRAFT',
            'DRAFT_AB',
            'DRAFT_AB_VARIANT',
            'ERROR',
            'LOSER_AB_VARIANT',
            'PAGE_STUB',
            'PRE_PROCESSING',
            'PROCESSING',
            'PUBLISHED',
            'PUBLISHED_AB',
            'PUBLISHED_AB_VARIANT',
            'PUBLISHED_OR_SCHEDULED',
            'RSS_TO_EMAIL_DRAFT',
            'RSS_TO_EMAIL_PUBLISHED',
            'SCHEDULED',
            'SCHEDULED_AB',
            'SCHEDULED_OR_PUBLISHED',
          ])
          .meta({
            description: 'A generated ENUM descibing the current state of this page.',
            examples: [null],
          }),
        currentlyPublished: z
          .boolean()
          .meta({
            description: 'Indicates whether the page is currently published.',
            examples: [null],
          }),
        domain: z
          .string()
          .meta({
            description:
              'The domain this page will resolve to. If null, the page will default to the primary domain for this content type.',
            examples: [null],
          }),
        dynamicPageDataSourceId: z
          .string()
          .meta({
            description: 'The identifier for the data source used by the dynamic page.',
            examples: [null],
          }),
        dynamicPageDataSourceType: z
          .int32()
          .meta({
            description: 'The type of data source used by the dynamic page.',
            examples: [null],
          }),
        dynamicPageHubDbTableId: z
          .string()
          .meta({
            description: 'The ID of the HubDB table this page references, if applicable',
            examples: [null],
          }),
        enableDomainStylesheets: z
          .boolean()
          .meta({
            description:
              'Boolean to determine whether or not the styles from the template should be applied.',
            examples: [null],
          }),
        enableLayoutStylesheets: z
          .boolean()
          .meta({
            description:
              'Boolean to determine whether or not the styles from the template should be applied.',
            examples: [null],
          }),
        featuredImage: z
          .string()
          .meta({ description: 'The featuredImage of this page.', examples: [null] }),
        featuredImageAltText: z
          .string()
          .meta({ description: 'Alt Text of the featuredImage.', examples: [null] }),
        folderId: z
          .string()
          .meta({
            description:
              'The ID of the associated folder this landing page is organized under in the app dashboard.',
            examples: [null],
          }),
        footerHtml: z
          .string()
          .meta({
            description:
              'Custom HTML for embed codes, javascript that should be placed before the </body> tag of the page.',
            examples: [null],
          }),
        headHtml: z
          .string()
          .meta({
            description:
              'Custom HTML for embed codes, javascript, etc. that goes in the <head> tag of the page.',
            examples: [null],
          }),
        htmlTitle: z
          .string()
          .meta({ description: 'The html title of this page.', examples: [null] }),
        id: z.string().meta({ description: 'The unique ID of the page.', examples: [null] }),
        includeDefaultCustomCss: z
          .boolean()
          .meta({
            description:
              'Boolean to determine whether or not the Primary CSS Files should be applied.',
            examples: [null],
          }),
        language: z
          .enum([
            'aa',
            'ab',
            'ae',
            'af',
            'af-na',
            'af-za',
            'agq',
            'agq-cm',
            'ak',
            'ak-gh',
            'am',
            'am-et',
            'an',
            'ann',
            'ann-ng',
            'ar',
            'ar-001',
            'ar-ae',
            'ar-bh',
            'ar-dj',
            'ar-dz',
            'ar-eg',
            'ar-eh',
            'ar-er',
            'ar-il',
            'ar-iq',
            'ar-jo',
            'ar-km',
            'ar-kw',
            'ar-lb',
            'ar-ly',
            'ar-ma',
            'ar-mr',
            'ar-om',
            'ar-ps',
            'ar-qa',
            'ar-sa',
            'ar-sd',
            'ar-so',
            'ar-ss',
            'ar-sy',
            'ar-td',
            'ar-tn',
            'ar-ye',
            'as',
            'as-in',
            'asa',
            'asa-tz',
            'ast',
            'ast-es',
            'av',
            'ay',
            'az',
            'az-az',
            'ba',
            'bal',
            'bal-pk',
            'bas',
            'bas-cm',
            'be',
            'be-by',
            'bem',
            'bem-zm',
            'bez',
            'bez-tz',
            'bg',
            'bg-bg',
            'bgc',
            'bgc-in',
            'bho',
            'bho-in',
            'bi',
            'blo',
            'blo-bj',
            'bm',
            'bm-ml',
            'bn',
            'bn-bd',
            'bn-in',
            'bo',
            'bo-cn',
            'bo-in',
            'br',
            'br-fr',
            'brx',
            'brx-in',
            'bs',
            'bs-ba',
            'ca',
            'ca-ad',
            'ca-es',
            'ca-fr',
            'ca-it',
            'ccp',
            'ccp-bd',
            'ccp-in',
            'ce',
            'ce-ru',
            'ceb',
            'ceb-ph',
            'cgg',
            'cgg-ug',
            'ch',
            'chr',
            'chr-us',
            'ckb',
            'ckb-iq',
            'ckb-ir',
            'co',
            'cr',
            'cs',
            'cs-cz',
            'csw',
            'csw-ca',
            'cu',
            'cu-ru',
            'cv',
            'cv-ru',
            'cy',
            'cy-gb',
            'da',
            'da-dk',
            'da-gl',
            'dav',
            'dav-ke',
            'de',
            'de-at',
            'de-be',
            'de-ch',
            'de-de',
            'de-gr',
            'de-it',
            'de-li',
            'de-lu',
            'dje',
            'dje-ne',
            'doi',
            'doi-in',
            'dsb',
            'dsb-de',
            'dua',
            'dua-cm',
            'dv',
            'dyo',
            'dyo-sn',
            'dz',
            'dz-bt',
            'ebu',
            'ebu-ke',
            'ee',
            'ee-gh',
            'ee-tg',
            'el',
            'el-cy',
            'el-gr',
            'en',
            'en-001',
            'en-150',
            'en-ae',
            'en-ag',
            'en-ai',
            'en-as',
            'en-at',
            'en-au',
            'en-bb',
            'en-be',
            'en-bi',
            'en-bm',
            'en-bs',
            'en-bw',
            'en-bz',
            'en-ca',
            'en-cc',
            'en-ch',
            'en-ck',
            'en-cm',
            'en-cn',
            'en-cx',
            'en-cy',
            'en-cz',
            'en-de',
            'en-dg',
            'en-dk',
            'en-dm',
            'en-ee',
            'en-eg',
            'en-er',
            'en-es',
            'en-fi',
            'en-fj',
            'en-fk',
            'en-fm',
            'en-fr',
            'en-gb',
            'en-gd',
            'en-gg',
            'en-gh',
            'en-gi',
            'en-gm',
            'en-gs',
            'en-gu',
            'en-gy',
            'en-hk',
            'en-hu',
            'en-id',
            'en-ie',
            'en-il',
            'en-im',
            'en-in',
            'en-io',
            'en-it',
            'en-je',
            'en-jm',
            'en-ke',
            'en-ki',
            'en-kn',
            'en-ky',
            'en-lc',
            'en-lr',
            'en-ls',
            'en-lu',
            'en-mg',
            'en-mh',
            'en-mo',
            'en-mp',
            'en-ms',
            'en-mt',
            'en-mu',
            'en-mv',
            'en-mw',
            'en-mx',
            'en-my',
            'en-na',
            'en-nf',
            'en-ng',
            'en-nl',
            'en-no',
            'en-nr',
            'en-nu',
            'en-nz',
            'en-pg',
            'en-ph',
            'en-pk',
            'en-pl',
            'en-pn',
            'en-pr',
            'en-pt',
            'en-pw',
            'en-ro',
            'en-rw',
            'en-sb',
            'en-sc',
            'en-sd',
            'en-se',
            'en-sg',
            'en-sh',
            'en-si',
            'en-sk',
            'en-sl',
            'en-ss',
            'en-sx',
            'en-sz',
            'en-tc',
            'en-th',
            'en-tk',
            'en-tn',
            'en-to',
            'en-tt',
            'en-tv',
            'en-tz',
            'en-ug',
            'en-um',
            'en-us',
            'en-vc',
            'en-vg',
            'en-vi',
            'en-vn',
            'en-vu',
            'en-ws',
            'en-za',
            'en-zm',
            'en-zw',
            'eo',
            'eo-001',
            'es',
            'es-419',
            'es-ar',
            'es-bo',
            'es-br',
            'es-bz',
            'es-cl',
            'es-co',
            'es-cr',
            'es-cu',
            'es-do',
            'es-ea',
            'es-ec',
            'es-es',
            'es-gq',
            'es-gt',
            'es-hn',
            'es-ic',
            'es-mx',
            'es-ni',
            'es-pa',
            'es-pe',
            'es-ph',
            'es-pr',
            'es-py',
            'es-sv',
            'es-us',
            'es-uy',
            'es-ve',
            'et',
            'et-ee',
            'eu',
            'eu-es',
            'ewo',
            'ewo-cm',
            'fa',
            'fa-af',
            'fa-ir',
            'ff',
            'ff-bf',
            'ff-cm',
            'ff-gh',
            'ff-gm',
            'ff-gn',
            'ff-gw',
            'ff-lr',
            'ff-mr',
            'ff-ne',
            'ff-ng',
            'ff-sl',
            'ff-sn',
            'fi',
            'fi-fi',
            'fil',
            'fil-ph',
            'fj',
            'fo',
            'fo-dk',
            'fo-fo',
            'fr',
            'fr-be',
            'fr-bf',
            'fr-bi',
            'fr-bj',
            'fr-bl',
            'fr-ca',
            'fr-cd',
            'fr-cf',
            'fr-cg',
            'fr-ch',
            'fr-ci',
            'fr-cm',
            'fr-dj',
            'fr-dz',
            'fr-fr',
            'fr-ga',
            'fr-gf',
            'fr-gn',
            'fr-gp',
            'fr-gq',
            'fr-ht',
            'fr-km',
            'fr-lu',
            'fr-ma',
            'fr-mc',
            'fr-mf',
            'fr-mg',
            'fr-ml',
            'fr-mq',
            'fr-mr',
            'fr-mu',
            'fr-nc',
            'fr-ne',
            'fr-pf',
            'fr-pm',
            'fr-re',
            'fr-rw',
            'fr-sc',
            'fr-sn',
            'fr-sy',
            'fr-td',
            'fr-tg',
            'fr-tn',
            'fr-vu',
            'fr-wf',
            'fr-yt',
            'frr',
            'frr-de',
            'fur',
            'fur-it',
            'fy',
            'fy-nl',
            'ga',
            'ga-gb',
            'ga-ie',
            'gaa',
            'gaa-gh',
            'gd',
            'gd-gb',
            'gl',
            'gl-es',
            'gn',
            'gsw',
            'gsw-ch',
            'gsw-fr',
            'gsw-li',
            'gu',
            'gu-in',
            'guz',
            'guz-ke',
            'gv',
            'gv-im',
            'ha',
            'ha-gh',
            'ha-ne',
            'ha-ng',
            'haw',
            'haw-us',
            'he',
            'he-il',
            'hi',
            'hi-in',
            'hmn',
            'ho',
            'hr',
            'hr-ba',
            'hr-hr',
            'hsb',
            'hsb-de',
            'ht',
            'ht-ht',
            'hu',
            'hu-hu',
            'hy',
            'hy-am',
            'hz',
            'ia',
            'ia-001',
            'id',
            'id-id',
            'ie',
            'ie-ee',
            'ig',
            'ig-ng',
            'ii',
            'ii-cn',
            'ik',
            'io',
            'is',
            'is-is',
            'it',
            'it-ch',
            'it-it',
            'it-sm',
            'it-va',
            'iu',
            'ja',
            'ja-jp',
            'jgo',
            'jgo-cm',
            'jmc',
            'jmc-tz',
            'jv',
            'jv-id',
            'ka',
            'ka-ge',
            'kab',
            'kab-dz',
            'kam',
            'kam-ke',
            'kar',
            'kde',
            'kde-tz',
            'kea',
            'kea-cv',
            'kg',
            'kgp',
            'kgp-br',
            'kh',
            'khq',
            'khq-ml',
            'ki',
            'ki-ke',
            'kj',
            'kk',
            'kk-kz',
            'kkj',
            'kkj-cm',
            'kl',
            'kl-gl',
            'kln',
            'kln-ke',
            'km',
            'km-kh',
            'kn',
            'kn-in',
            'ko',
            'ko-cn',
            'ko-kp',
            'ko-kr',
            'kok',
            'kok-in',
            'kr',
            'ks',
            'ks-in',
            'ksb',
            'ksb-tz',
            'ksf',
            'ksf-cm',
            'ksh',
            'ksh-de',
            'ku',
            'ku-tr',
            'kv',
            'kw',
            'kw-gb',
            'kxv',
            'kxv-in',
            'ky',
            'ky-kg',
            'la',
            'lag',
            'lag-tz',
            'lb',
            'lb-lu',
            'lg',
            'lg-ug',
            'li',
            'lij',
            'lij-it',
            'lkt',
            'lkt-us',
            'lmo',
            'lmo-it',
            'ln',
            'ln-ao',
            'ln-cd',
            'ln-cf',
            'ln-cg',
            'lo',
            'lo-la',
            'lrc',
            'lrc-iq',
            'lrc-ir',
            'lt',
            'lt-lt',
            'lu',
            'lu-cd',
            'luo',
            'luo-ke',
            'luy',
            'luy-ke',
            'lv',
            'lv-lv',
            'mai',
            'mai-in',
            'mas',
            'mas-ke',
            'mas-tz',
            'mdf',
            'mdf-ru',
            'mer',
            'mer-ke',
            'mfe',
            'mfe-mu',
            'mg',
            'mg-mg',
            'mgh',
            'mgh-mz',
            'mgo',
            'mgo-cm',
            'mh',
            'mi',
            'mi-nz',
            'mk',
            'mk-mk',
            'ml',
            'ml-in',
            'mn',
            'mn-mn',
            'mni',
            'mni-in',
            'mr',
            'mr-in',
            'ms',
            'ms-bn',
            'ms-id',
            'ms-my',
            'ms-sg',
            'mt',
            'mt-mt',
            'mua',
            'mua-cm',
            'my',
            'my-mm',
            'mzn',
            'mzn-ir',
            'na',
            'naq',
            'naq-na',
            'nb',
            'nb-no',
            'nb-sj',
            'nd',
            'nd-zw',
            'nds',
            'nds-de',
            'nds-nl',
            'ne',
            'ne-in',
            'ne-np',
            'ng',
            'nl',
            'nl-aw',
            'nl-be',
            'nl-bq',
            'nl-ch',
            'nl-cw',
            'nl-lu',
            'nl-nl',
            'nl-sr',
            'nl-sx',
            'nmg',
            'nmg-cm',
            'nn',
            'nn-no',
            'nnh',
            'nnh-cm',
            'no',
            'no-no',
            'nqo',
            'nqo-gn',
            'nr',
            'nso',
            'nso-za',
            'nus',
            'nus-ss',
            'nv',
            'ny',
            'nyn',
            'nyn-ug',
            'oc',
            'oc-es',
            'oc-fr',
            'oj',
            'om',
            'om-et',
            'om-ke',
            'or',
            'or-in',
            'os',
            'os-ge',
            'os-ru',
            'pa',
            'pa-in',
            'pa-pk',
            'pcm',
            'pcm-ng',
            'pi',
            'pis',
            'pis-sb',
            'pl',
            'pl-pl',
            'prg',
            'prg-001',
            'ps',
            'ps-af',
            'ps-pk',
            'pt',
            'pt-ao',
            'pt-br',
            'pt-ch',
            'pt-cv',
            'pt-gq',
            'pt-gw',
            'pt-lu',
            'pt-mo',
            'pt-mz',
            'pt-pt',
            'pt-st',
            'pt-tl',
            'qu',
            'qu-bo',
            'qu-ec',
            'qu-pe',
            'raj',
            'raj-in',
            'rm',
            'rm-ch',
            'rn',
            'rn-bi',
            'ro',
            'ro-md',
            'ro-ro',
            'rof',
            'rof-tz',
            'ru',
            'ru-by',
            'ru-kg',
            'ru-kz',
            'ru-md',
            'ru-ru',
            'ru-ua',
            'rw',
            'rw-rw',
            'rwk',
            'rwk-tz',
            'sa',
            'sa-in',
            'sah',
            'sah-ru',
            'saq',
            'saq-ke',
            'sat',
            'sat-in',
            'sbp',
            'sbp-tz',
            'sc',
            'sc-it',
            'sd',
            'sd-in',
            'sd-pk',
            'se',
            'se-fi',
            'se-no',
            'se-se',
            'seh',
            'seh-mz',
            'ses',
            'ses-ml',
            'sg',
            'sg-cf',
            'shi',
            'shi-ma',
            'si',
            'si-lk',
            'sk',
            'sk-sk',
            'sl',
            'sl-si',
            'sm',
            'smn',
            'smn-fi',
            'sms',
            'sms-fi',
            'sn',
            'sn-zw',
            'so',
            'so-dj',
            'so-et',
            'so-ke',
            'so-so',
            'sq',
            'sq-al',
            'sq-mk',
            'sq-xk',
            'sr',
            'sr-ba',
            'sr-cs',
            'sr-me',
            'sr-rs',
            'sr-xk',
            'ss',
            'st',
            'st-ls',
            'st-za',
            'su',
            'su-id',
            'sv',
            'sv-ax',
            'sv-fi',
            'sv-se',
            'sw',
            'sw-cd',
            'sw-ke',
            'sw-tz',
            'sw-ug',
            'sy',
            'syr',
            'syr-iq',
            'syr-sy',
            'szl',
            'szl-pl',
            'ta',
            'ta-in',
            'ta-lk',
            'ta-my',
            'ta-sg',
            'te',
            'te-in',
            'teo',
            'teo-ke',
            'teo-ug',
            'tg',
            'tg-tj',
            'th',
            'th-th',
            'ti',
            'ti-er',
            'ti-et',
            'tk',
            'tk-tm',
            'tl',
            'tn',
            'tn-bw',
            'tn-za',
            'to',
            'to-to',
            'tok',
            'tok-001',
            'tr',
            'tr-cy',
            'tr-tr',
            'ts',
            'tt',
            'tt-ru',
            'tw',
            'twq',
            'twq-ne',
            'ty',
            'tzm',
            'tzm-ma',
            'ug',
            'ug-cn',
            'uk',
            'uk-ua',
            'ur',
            'ur-in',
            'ur-pk',
            'uz',
            'uz-af',
            'uz-uz',
            'vai',
            'vai-lr',
            've',
            'vec',
            'vec-it',
            'vi',
            'vi-vn',
            'vmw',
            'vmw-mz',
            'vo',
            'vo-001',
            'vun',
            'vun-tz',
            'wa',
            'wae',
            'wae-ch',
            'wo',
            'wo-sn',
            'xh',
            'xh-za',
            'xnr',
            'xnr-in',
            'xog',
            'xog-ug',
            'yav',
            'yav-cm',
            'yi',
            'yi-001',
            'yi-ua',
            'yo',
            'yo-bj',
            'yo-ng',
            'yrl',
            'yrl-br',
            'yrl-co',
            'yrl-ve',
            'yue',
            'yue-cn',
            'yue-hk',
            'yue-mo',
            'za',
            'za-cn',
            'zgh',
            'zgh-ma',
            'zh',
            'zh-cn',
            'zh-hans',
            'zh-hant',
            'zh-hk',
            'zh-mo',
            'zh-my',
            'zh-sg',
            'zh-tw',
            'zu',
            'zu-za',
          ])
          .meta({
            description:
              'The explicitly defined ISO 639 language code of the page. If null, the page will default to the language of the Domain.',
            examples: [null],
          }),
        layoutSections: z
          .record(z.string(), LayoutSectionSchema)
          .meta({
            description: 'A structure detailing the layout sections of the page.',
            examples: [null],
          }),
        linkRelCanonicalUrl: z
          .string()
          .meta({
            description:
              'Optional override to set the URL to be used in the rel=canonical link tag on the page.',
            examples: [null],
          }),
        mabExperimentId: z
          .string()
          .meta({
            description:
              'The ID of the MAB test (or dynamic test) associated with this page, if applicable',
            examples: [null],
          }),
        metaDescription: z
          .string()
          .meta({
            description: 'A description that goes in <meta> tag on the page.',
            examples: [null],
          }),
        name: z.string().meta({ description: 'The internal name of the page.', examples: [null] }),
        pageExpiryDate: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The date at which this page should expire and begin redirecting to another url or page.',
            examples: [null],
          }),
        pageExpiryEnabled: z
          .boolean()
          .meta({
            description:
              'Boolean describing if the page expiration feature is enabled for this page',
            examples: [null],
          }),
        pageExpiryRedirectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              "The ID of another page this page's url should redirect to once this page expires. Should only set this or pageExpiryRedirectUrl.",
            examples: [null],
          }),
        pageExpiryRedirectUrl: z
          .string()
          .meta({
            description:
              "The URL this page's url should redirect to once this page expires. Should only set this or pageExpiryRedirectId.",
            examples: [null],
          }),
        pageRedirected: z
          .boolean()
          .meta({
            description:
              'A generated Boolean describing whether or not this page is currently expired and being redirected.',
            examples: [null],
          }),
        password: z
          .string()
          .meta({
            description:
              'Set this to create a password protected page. Entering the password will be required to view the page.',
            examples: [null],
          }),
        publicAccessRules: z
          .array(PublicAccessRuleSchema)
          .meta({
            description: 'Rules for require member registration to access private content.',
            examples: [null],
          }),
        publicAccessRulesEnabled: z
          .boolean()
          .meta({
            description: 'Boolean to determine whether or not to respect publicAccessRules.',
            examples: [null],
          }),
        publishDate: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The date (ISO8601 format) the page is to be published at.',
            examples: [null],
          }),
        publishImmediately: z
          .boolean()
          .meta({
            description:
              'Set this to true if you want to be published immediately when the schedule publish endpoint is called, and to ignore the publish_date setting.',
            examples: [null],
          }),
        slug: z
          .string()
          .meta({
            description:
              'The path of the this page. This field is appended to the domain to construct the url of this page.',
            examples: [null],
          }),
        state: z
          .string()
          .max(25)
          .meta({
            description: 'An ENUM descibing the current state of this page.',
            examples: [null],
          }),
        subcategory: z
          .string()
          .meta({
            description:
              'Details the type of page this is. Should always be landing_page or site_page',
            examples: [null],
          }),
        templatePath: z
          .string()
          .meta({
            description: 'String detailing the path of the template used for this page.',
            examples: [null],
          }),
        themeSettingsValues: z
          .record(z.string(), z.object({}).meta({ examples: [null] }))
          .meta({
            description: 'A collection of settings specific to the theme applied to the page.',
            examples: [null],
          }),
        translatedFromId: z
          .string()
          .meta({
            description: 'ID of the primary page this object was translated from.',
            examples: [null],
          }),
        translations: z
          .record(z.string(), ContentLanguageVariationSchema)
          .meta({
            description:
              'A map of translations for the page, each associated with a specific language variation.',
            examples: [null],
          }),
        updated: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The timestamp indicating when the page was last updated.',
            examples: [null],
          }),
        updatedById: z
          .string()
          .meta({ description: 'The ID of the user that updated this page.', examples: [null] }),
        url: z
          .string()
          .meta({
            description: 'A generated field representing the URL of this page.',
            examples: [null],
          }),
        useFeaturedImage: z
          .boolean()
          .meta({
            description: 'Boolean to determine if this page should use a featuredImage.',
            examples: [null],
          }),
        widgetContainers: z
          .record(z.string(), z.object({}).meta({ examples: [null] }))
          .meta({
            description:
              'A data structure containing the data for all the modules inside the containers for this page. This will only be populated if the page has widget containers.',
            examples: [null],
          }),
        widgets: z
          .record(z.string(), z.object({}).meta({ examples: [null] }))
          .meta({
            description: 'A data structure containing the data for all the modules for this page.',
            examples: [null],
          }),
      }),
    )
    .output(PageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCmsPages202609SitePagesObjectIdDraft: t.procedure
    .input(z.object({ objectId: z.string().meta({ examples: [null] }) }))
    .output(PageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCmsPages202609SitePagesObjectIdDraft: t.procedure
    .input(
      z.object({
        objectId: z.string().meta({ examples: [null] }),
        abStatus: z
          .enum([
            'automated_loser_variant',
            'automated_master',
            'automated_variant',
            'loser_variant',
            'mab_master',
            'mab_variant',
            'master',
            'variant',
          ])
          .meta({
            description: 'The status of the AB test associated with this page, if applicable',
            examples: [null],
          }),
        abTestId: z
          .string()
          .meta({
            description: 'The ID of the AB test associated with this page, if applicable',
            examples: [null],
          }),
        archivedAt: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The timestamp when this page was deleted.', examples: [null] }),
        archivedInDashboard: z
          .boolean()
          .meta({
            description:
              'If True, the page will not show up in your dashboard, although the page could still be live.',
            examples: [null],
          }),
        attachedStylesheets: z
          .array(
            z
              .record(z.string(), z.object({}).meta({ examples: [null] }))
              .meta({ examples: [null] }),
          )
          .meta({
            description:
              'List of stylesheets to attach to this page. These stylesheets are attached to just this page. Order of precedence is bottom to top, just like in the HTML.',
            examples: [null],
          }),
        authorName: z
          .string()
          .meta({ description: 'The name of the user that updated this page.', examples: [null] }),
        campaign: z
          .string()
          .meta({
            description: 'The GUID of the marketing campaign this page is a part of.',
            examples: [null],
          }),
        categoryId: z
          .int32()
          .meta({
            description: 'ID of the type of object this is. Should always .',
            examples: [null],
          }),
        contentGroupId: z
          .string()
          .meta({
            description:
              'Required when creating or cloning blog posts. The unique identifier for the content group associated with the blog. ',
            examples: [null],
          }),
        contentTypeCategory: z
          .enum([
            '0',
            '1',
            '10',
            '11',
            '12',
            '13',
            '14',
            '15',
            '16',
            '17',
            '18',
            '19',
            '2',
            '20',
            '21',
            '22',
            '3',
            '4',
            '5',
            '6',
            '7',
            '8',
            '9',
          ])
          .meta({
            description:
              'An ENUM descibing the type of this object. Should be either LANDING_PAGE or SITE_PAGE.',
            examples: [null],
          }),
        created: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The timestamp indicating when the page was created.',
            examples: [null],
          }),
        createdById: z
          .string()
          .meta({ description: 'The ID of the user that created this page.', examples: [null] }),
        currentState: z
          .enum([
            'AGENT_GENERATED',
            'AUTOMATED',
            'AUTOMATED_AB',
            'AUTOMATED_AB_VARIANT',
            'AUTOMATED_DRAFT',
            'AUTOMATED_DRAFT_AB',
            'AUTOMATED_DRAFT_ABVARIANT',
            'AUTOMATED_FOR_FORM',
            'AUTOMATED_FOR_FORM_BUFFER',
            'AUTOMATED_FOR_FORM_DRAFT',
            'AUTOMATED_FOR_FORM_LEGACY',
            'AUTOMATED_LOSER_ABVARIANT',
            'AUTOMATED_SENDING',
            'BLOG_EMAIL_DRAFT',
            'BLOG_EMAIL_PUBLISHED',
            'DRAFT',
            'DRAFT_AB',
            'DRAFT_AB_VARIANT',
            'ERROR',
            'LOSER_AB_VARIANT',
            'PAGE_STUB',
            'PRE_PROCESSING',
            'PROCESSING',
            'PUBLISHED',
            'PUBLISHED_AB',
            'PUBLISHED_AB_VARIANT',
            'PUBLISHED_OR_SCHEDULED',
            'RSS_TO_EMAIL_DRAFT',
            'RSS_TO_EMAIL_PUBLISHED',
            'SCHEDULED',
            'SCHEDULED_AB',
            'SCHEDULED_OR_PUBLISHED',
          ])
          .meta({
            description: 'A generated ENUM descibing the current state of this page.',
            examples: [null],
          }),
        currentlyPublished: z
          .boolean()
          .meta({
            description: 'Indicates whether the page is currently published.',
            examples: [null],
          }),
        domain: z
          .string()
          .meta({
            description:
              'The domain this page will resolve to. If null, the page will default to the primary domain for this content type.',
            examples: [null],
          }),
        dynamicPageDataSourceId: z
          .string()
          .meta({
            description: 'The identifier for the data source used by the dynamic page.',
            examples: [null],
          }),
        dynamicPageDataSourceType: z
          .int32()
          .meta({
            description: 'The type of data source used by the dynamic page.',
            examples: [null],
          }),
        dynamicPageHubDbTableId: z
          .string()
          .meta({
            description: 'The ID of the HubDB table this page references, if applicable',
            examples: [null],
          }),
        enableDomainStylesheets: z
          .boolean()
          .meta({
            description:
              'Boolean to determine whether or not the styles from the template should be applied.',
            examples: [null],
          }),
        enableLayoutStylesheets: z
          .boolean()
          .meta({
            description:
              'Boolean to determine whether or not the styles from the template should be applied.',
            examples: [null],
          }),
        featuredImage: z
          .string()
          .meta({ description: 'The featuredImage of this page.', examples: [null] }),
        featuredImageAltText: z
          .string()
          .meta({ description: 'Alt Text of the featuredImage.', examples: [null] }),
        folderId: z
          .string()
          .meta({
            description:
              'The ID of the associated folder this landing page is organized under in the app dashboard.',
            examples: [null],
          }),
        footerHtml: z
          .string()
          .meta({
            description:
              'Custom HTML for embed codes, javascript that should be placed before the </body> tag of the page.',
            examples: [null],
          }),
        headHtml: z
          .string()
          .meta({
            description:
              'Custom HTML for embed codes, javascript, etc. that goes in the <head> tag of the page.',
            examples: [null],
          }),
        htmlTitle: z
          .string()
          .meta({ description: 'The html title of this page.', examples: [null] }),
        id: z.string().meta({ description: 'The unique ID of the page.', examples: [null] }),
        includeDefaultCustomCss: z
          .boolean()
          .meta({
            description:
              'Boolean to determine whether or not the Primary CSS Files should be applied.',
            examples: [null],
          }),
        language: z
          .enum([
            'aa',
            'ab',
            'ae',
            'af',
            'af-na',
            'af-za',
            'agq',
            'agq-cm',
            'ak',
            'ak-gh',
            'am',
            'am-et',
            'an',
            'ann',
            'ann-ng',
            'ar',
            'ar-001',
            'ar-ae',
            'ar-bh',
            'ar-dj',
            'ar-dz',
            'ar-eg',
            'ar-eh',
            'ar-er',
            'ar-il',
            'ar-iq',
            'ar-jo',
            'ar-km',
            'ar-kw',
            'ar-lb',
            'ar-ly',
            'ar-ma',
            'ar-mr',
            'ar-om',
            'ar-ps',
            'ar-qa',
            'ar-sa',
            'ar-sd',
            'ar-so',
            'ar-ss',
            'ar-sy',
            'ar-td',
            'ar-tn',
            'ar-ye',
            'as',
            'as-in',
            'asa',
            'asa-tz',
            'ast',
            'ast-es',
            'av',
            'ay',
            'az',
            'az-az',
            'ba',
            'bal',
            'bal-pk',
            'bas',
            'bas-cm',
            'be',
            'be-by',
            'bem',
            'bem-zm',
            'bez',
            'bez-tz',
            'bg',
            'bg-bg',
            'bgc',
            'bgc-in',
            'bho',
            'bho-in',
            'bi',
            'blo',
            'blo-bj',
            'bm',
            'bm-ml',
            'bn',
            'bn-bd',
            'bn-in',
            'bo',
            'bo-cn',
            'bo-in',
            'br',
            'br-fr',
            'brx',
            'brx-in',
            'bs',
            'bs-ba',
            'ca',
            'ca-ad',
            'ca-es',
            'ca-fr',
            'ca-it',
            'ccp',
            'ccp-bd',
            'ccp-in',
            'ce',
            'ce-ru',
            'ceb',
            'ceb-ph',
            'cgg',
            'cgg-ug',
            'ch',
            'chr',
            'chr-us',
            'ckb',
            'ckb-iq',
            'ckb-ir',
            'co',
            'cr',
            'cs',
            'cs-cz',
            'csw',
            'csw-ca',
            'cu',
            'cu-ru',
            'cv',
            'cv-ru',
            'cy',
            'cy-gb',
            'da',
            'da-dk',
            'da-gl',
            'dav',
            'dav-ke',
            'de',
            'de-at',
            'de-be',
            'de-ch',
            'de-de',
            'de-gr',
            'de-it',
            'de-li',
            'de-lu',
            'dje',
            'dje-ne',
            'doi',
            'doi-in',
            'dsb',
            'dsb-de',
            'dua',
            'dua-cm',
            'dv',
            'dyo',
            'dyo-sn',
            'dz',
            'dz-bt',
            'ebu',
            'ebu-ke',
            'ee',
            'ee-gh',
            'ee-tg',
            'el',
            'el-cy',
            'el-gr',
            'en',
            'en-001',
            'en-150',
            'en-ae',
            'en-ag',
            'en-ai',
            'en-as',
            'en-at',
            'en-au',
            'en-bb',
            'en-be',
            'en-bi',
            'en-bm',
            'en-bs',
            'en-bw',
            'en-bz',
            'en-ca',
            'en-cc',
            'en-ch',
            'en-ck',
            'en-cm',
            'en-cn',
            'en-cx',
            'en-cy',
            'en-cz',
            'en-de',
            'en-dg',
            'en-dk',
            'en-dm',
            'en-ee',
            'en-eg',
            'en-er',
            'en-es',
            'en-fi',
            'en-fj',
            'en-fk',
            'en-fm',
            'en-fr',
            'en-gb',
            'en-gd',
            'en-gg',
            'en-gh',
            'en-gi',
            'en-gm',
            'en-gs',
            'en-gu',
            'en-gy',
            'en-hk',
            'en-hu',
            'en-id',
            'en-ie',
            'en-il',
            'en-im',
            'en-in',
            'en-io',
            'en-it',
            'en-je',
            'en-jm',
            'en-ke',
            'en-ki',
            'en-kn',
            'en-ky',
            'en-lc',
            'en-lr',
            'en-ls',
            'en-lu',
            'en-mg',
            'en-mh',
            'en-mo',
            'en-mp',
            'en-ms',
            'en-mt',
            'en-mu',
            'en-mv',
            'en-mw',
            'en-mx',
            'en-my',
            'en-na',
            'en-nf',
            'en-ng',
            'en-nl',
            'en-no',
            'en-nr',
            'en-nu',
            'en-nz',
            'en-pg',
            'en-ph',
            'en-pk',
            'en-pl',
            'en-pn',
            'en-pr',
            'en-pt',
            'en-pw',
            'en-ro',
            'en-rw',
            'en-sb',
            'en-sc',
            'en-sd',
            'en-se',
            'en-sg',
            'en-sh',
            'en-si',
            'en-sk',
            'en-sl',
            'en-ss',
            'en-sx',
            'en-sz',
            'en-tc',
            'en-th',
            'en-tk',
            'en-tn',
            'en-to',
            'en-tt',
            'en-tv',
            'en-tz',
            'en-ug',
            'en-um',
            'en-us',
            'en-vc',
            'en-vg',
            'en-vi',
            'en-vn',
            'en-vu',
            'en-ws',
            'en-za',
            'en-zm',
            'en-zw',
            'eo',
            'eo-001',
            'es',
            'es-419',
            'es-ar',
            'es-bo',
            'es-br',
            'es-bz',
            'es-cl',
            'es-co',
            'es-cr',
            'es-cu',
            'es-do',
            'es-ea',
            'es-ec',
            'es-es',
            'es-gq',
            'es-gt',
            'es-hn',
            'es-ic',
            'es-mx',
            'es-ni',
            'es-pa',
            'es-pe',
            'es-ph',
            'es-pr',
            'es-py',
            'es-sv',
            'es-us',
            'es-uy',
            'es-ve',
            'et',
            'et-ee',
            'eu',
            'eu-es',
            'ewo',
            'ewo-cm',
            'fa',
            'fa-af',
            'fa-ir',
            'ff',
            'ff-bf',
            'ff-cm',
            'ff-gh',
            'ff-gm',
            'ff-gn',
            'ff-gw',
            'ff-lr',
            'ff-mr',
            'ff-ne',
            'ff-ng',
            'ff-sl',
            'ff-sn',
            'fi',
            'fi-fi',
            'fil',
            'fil-ph',
            'fj',
            'fo',
            'fo-dk',
            'fo-fo',
            'fr',
            'fr-be',
            'fr-bf',
            'fr-bi',
            'fr-bj',
            'fr-bl',
            'fr-ca',
            'fr-cd',
            'fr-cf',
            'fr-cg',
            'fr-ch',
            'fr-ci',
            'fr-cm',
            'fr-dj',
            'fr-dz',
            'fr-fr',
            'fr-ga',
            'fr-gf',
            'fr-gn',
            'fr-gp',
            'fr-gq',
            'fr-ht',
            'fr-km',
            'fr-lu',
            'fr-ma',
            'fr-mc',
            'fr-mf',
            'fr-mg',
            'fr-ml',
            'fr-mq',
            'fr-mr',
            'fr-mu',
            'fr-nc',
            'fr-ne',
            'fr-pf',
            'fr-pm',
            'fr-re',
            'fr-rw',
            'fr-sc',
            'fr-sn',
            'fr-sy',
            'fr-td',
            'fr-tg',
            'fr-tn',
            'fr-vu',
            'fr-wf',
            'fr-yt',
            'frr',
            'frr-de',
            'fur',
            'fur-it',
            'fy',
            'fy-nl',
            'ga',
            'ga-gb',
            'ga-ie',
            'gaa',
            'gaa-gh',
            'gd',
            'gd-gb',
            'gl',
            'gl-es',
            'gn',
            'gsw',
            'gsw-ch',
            'gsw-fr',
            'gsw-li',
            'gu',
            'gu-in',
            'guz',
            'guz-ke',
            'gv',
            'gv-im',
            'ha',
            'ha-gh',
            'ha-ne',
            'ha-ng',
            'haw',
            'haw-us',
            'he',
            'he-il',
            'hi',
            'hi-in',
            'hmn',
            'ho',
            'hr',
            'hr-ba',
            'hr-hr',
            'hsb',
            'hsb-de',
            'ht',
            'ht-ht',
            'hu',
            'hu-hu',
            'hy',
            'hy-am',
            'hz',
            'ia',
            'ia-001',
            'id',
            'id-id',
            'ie',
            'ie-ee',
            'ig',
            'ig-ng',
            'ii',
            'ii-cn',
            'ik',
            'io',
            'is',
            'is-is',
            'it',
            'it-ch',
            'it-it',
            'it-sm',
            'it-va',
            'iu',
            'ja',
            'ja-jp',
            'jgo',
            'jgo-cm',
            'jmc',
            'jmc-tz',
            'jv',
            'jv-id',
            'ka',
            'ka-ge',
            'kab',
            'kab-dz',
            'kam',
            'kam-ke',
            'kar',
            'kde',
            'kde-tz',
            'kea',
            'kea-cv',
            'kg',
            'kgp',
            'kgp-br',
            'kh',
            'khq',
            'khq-ml',
            'ki',
            'ki-ke',
            'kj',
            'kk',
            'kk-kz',
            'kkj',
            'kkj-cm',
            'kl',
            'kl-gl',
            'kln',
            'kln-ke',
            'km',
            'km-kh',
            'kn',
            'kn-in',
            'ko',
            'ko-cn',
            'ko-kp',
            'ko-kr',
            'kok',
            'kok-in',
            'kr',
            'ks',
            'ks-in',
            'ksb',
            'ksb-tz',
            'ksf',
            'ksf-cm',
            'ksh',
            'ksh-de',
            'ku',
            'ku-tr',
            'kv',
            'kw',
            'kw-gb',
            'kxv',
            'kxv-in',
            'ky',
            'ky-kg',
            'la',
            'lag',
            'lag-tz',
            'lb',
            'lb-lu',
            'lg',
            'lg-ug',
            'li',
            'lij',
            'lij-it',
            'lkt',
            'lkt-us',
            'lmo',
            'lmo-it',
            'ln',
            'ln-ao',
            'ln-cd',
            'ln-cf',
            'ln-cg',
            'lo',
            'lo-la',
            'lrc',
            'lrc-iq',
            'lrc-ir',
            'lt',
            'lt-lt',
            'lu',
            'lu-cd',
            'luo',
            'luo-ke',
            'luy',
            'luy-ke',
            'lv',
            'lv-lv',
            'mai',
            'mai-in',
            'mas',
            'mas-ke',
            'mas-tz',
            'mdf',
            'mdf-ru',
            'mer',
            'mer-ke',
            'mfe',
            'mfe-mu',
            'mg',
            'mg-mg',
            'mgh',
            'mgh-mz',
            'mgo',
            'mgo-cm',
            'mh',
            'mi',
            'mi-nz',
            'mk',
            'mk-mk',
            'ml',
            'ml-in',
            'mn',
            'mn-mn',
            'mni',
            'mni-in',
            'mr',
            'mr-in',
            'ms',
            'ms-bn',
            'ms-id',
            'ms-my',
            'ms-sg',
            'mt',
            'mt-mt',
            'mua',
            'mua-cm',
            'my',
            'my-mm',
            'mzn',
            'mzn-ir',
            'na',
            'naq',
            'naq-na',
            'nb',
            'nb-no',
            'nb-sj',
            'nd',
            'nd-zw',
            'nds',
            'nds-de',
            'nds-nl',
            'ne',
            'ne-in',
            'ne-np',
            'ng',
            'nl',
            'nl-aw',
            'nl-be',
            'nl-bq',
            'nl-ch',
            'nl-cw',
            'nl-lu',
            'nl-nl',
            'nl-sr',
            'nl-sx',
            'nmg',
            'nmg-cm',
            'nn',
            'nn-no',
            'nnh',
            'nnh-cm',
            'no',
            'no-no',
            'nqo',
            'nqo-gn',
            'nr',
            'nso',
            'nso-za',
            'nus',
            'nus-ss',
            'nv',
            'ny',
            'nyn',
            'nyn-ug',
            'oc',
            'oc-es',
            'oc-fr',
            'oj',
            'om',
            'om-et',
            'om-ke',
            'or',
            'or-in',
            'os',
            'os-ge',
            'os-ru',
            'pa',
            'pa-in',
            'pa-pk',
            'pcm',
            'pcm-ng',
            'pi',
            'pis',
            'pis-sb',
            'pl',
            'pl-pl',
            'prg',
            'prg-001',
            'ps',
            'ps-af',
            'ps-pk',
            'pt',
            'pt-ao',
            'pt-br',
            'pt-ch',
            'pt-cv',
            'pt-gq',
            'pt-gw',
            'pt-lu',
            'pt-mo',
            'pt-mz',
            'pt-pt',
            'pt-st',
            'pt-tl',
            'qu',
            'qu-bo',
            'qu-ec',
            'qu-pe',
            'raj',
            'raj-in',
            'rm',
            'rm-ch',
            'rn',
            'rn-bi',
            'ro',
            'ro-md',
            'ro-ro',
            'rof',
            'rof-tz',
            'ru',
            'ru-by',
            'ru-kg',
            'ru-kz',
            'ru-md',
            'ru-ru',
            'ru-ua',
            'rw',
            'rw-rw',
            'rwk',
            'rwk-tz',
            'sa',
            'sa-in',
            'sah',
            'sah-ru',
            'saq',
            'saq-ke',
            'sat',
            'sat-in',
            'sbp',
            'sbp-tz',
            'sc',
            'sc-it',
            'sd',
            'sd-in',
            'sd-pk',
            'se',
            'se-fi',
            'se-no',
            'se-se',
            'seh',
            'seh-mz',
            'ses',
            'ses-ml',
            'sg',
            'sg-cf',
            'shi',
            'shi-ma',
            'si',
            'si-lk',
            'sk',
            'sk-sk',
            'sl',
            'sl-si',
            'sm',
            'smn',
            'smn-fi',
            'sms',
            'sms-fi',
            'sn',
            'sn-zw',
            'so',
            'so-dj',
            'so-et',
            'so-ke',
            'so-so',
            'sq',
            'sq-al',
            'sq-mk',
            'sq-xk',
            'sr',
            'sr-ba',
            'sr-cs',
            'sr-me',
            'sr-rs',
            'sr-xk',
            'ss',
            'st',
            'st-ls',
            'st-za',
            'su',
            'su-id',
            'sv',
            'sv-ax',
            'sv-fi',
            'sv-se',
            'sw',
            'sw-cd',
            'sw-ke',
            'sw-tz',
            'sw-ug',
            'sy',
            'syr',
            'syr-iq',
            'syr-sy',
            'szl',
            'szl-pl',
            'ta',
            'ta-in',
            'ta-lk',
            'ta-my',
            'ta-sg',
            'te',
            'te-in',
            'teo',
            'teo-ke',
            'teo-ug',
            'tg',
            'tg-tj',
            'th',
            'th-th',
            'ti',
            'ti-er',
            'ti-et',
            'tk',
            'tk-tm',
            'tl',
            'tn',
            'tn-bw',
            'tn-za',
            'to',
            'to-to',
            'tok',
            'tok-001',
            'tr',
            'tr-cy',
            'tr-tr',
            'ts',
            'tt',
            'tt-ru',
            'tw',
            'twq',
            'twq-ne',
            'ty',
            'tzm',
            'tzm-ma',
            'ug',
            'ug-cn',
            'uk',
            'uk-ua',
            'ur',
            'ur-in',
            'ur-pk',
            'uz',
            'uz-af',
            'uz-uz',
            'vai',
            'vai-lr',
            've',
            'vec',
            'vec-it',
            'vi',
            'vi-vn',
            'vmw',
            'vmw-mz',
            'vo',
            'vo-001',
            'vun',
            'vun-tz',
            'wa',
            'wae',
            'wae-ch',
            'wo',
            'wo-sn',
            'xh',
            'xh-za',
            'xnr',
            'xnr-in',
            'xog',
            'xog-ug',
            'yav',
            'yav-cm',
            'yi',
            'yi-001',
            'yi-ua',
            'yo',
            'yo-bj',
            'yo-ng',
            'yrl',
            'yrl-br',
            'yrl-co',
            'yrl-ve',
            'yue',
            'yue-cn',
            'yue-hk',
            'yue-mo',
            'za',
            'za-cn',
            'zgh',
            'zgh-ma',
            'zh',
            'zh-cn',
            'zh-hans',
            'zh-hant',
            'zh-hk',
            'zh-mo',
            'zh-my',
            'zh-sg',
            'zh-tw',
            'zu',
            'zu-za',
          ])
          .meta({
            description:
              'The explicitly defined ISO 639 language code of the page. If null, the page will default to the language of the Domain.',
            examples: [null],
          }),
        layoutSections: z
          .record(z.string(), LayoutSectionSchema)
          .meta({
            description: 'A structure detailing the layout sections of the page.',
            examples: [null],
          }),
        linkRelCanonicalUrl: z
          .string()
          .meta({
            description:
              'Optional override to set the URL to be used in the rel=canonical link tag on the page.',
            examples: [null],
          }),
        mabExperimentId: z
          .string()
          .meta({
            description:
              'The ID of the MAB test (or dynamic test) associated with this page, if applicable',
            examples: [null],
          }),
        metaDescription: z
          .string()
          .meta({
            description: 'A description that goes in <meta> tag on the page.',
            examples: [null],
          }),
        name: z.string().meta({ description: 'The internal name of the page.', examples: [null] }),
        pageExpiryDate: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The date at which this page should expire and begin redirecting to another url or page.',
            examples: [null],
          }),
        pageExpiryEnabled: z
          .boolean()
          .meta({
            description:
              'Boolean describing if the page expiration feature is enabled for this page',
            examples: [null],
          }),
        pageExpiryRedirectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              "The ID of another page this page's url should redirect to once this page expires. Should only set this or pageExpiryRedirectUrl.",
            examples: [null],
          }),
        pageExpiryRedirectUrl: z
          .string()
          .meta({
            description:
              "The URL this page's url should redirect to once this page expires. Should only set this or pageExpiryRedirectId.",
            examples: [null],
          }),
        pageRedirected: z
          .boolean()
          .meta({
            description:
              'A generated Boolean describing whether or not this page is currently expired and being redirected.',
            examples: [null],
          }),
        password: z
          .string()
          .meta({
            description:
              'Set this to create a password protected page. Entering the password will be required to view the page.',
            examples: [null],
          }),
        publicAccessRules: z
          .array(PublicAccessRuleSchema)
          .meta({
            description: 'Rules for require member registration to access private content.',
            examples: [null],
          }),
        publicAccessRulesEnabled: z
          .boolean()
          .meta({
            description: 'Boolean to determine whether or not to respect publicAccessRules.',
            examples: [null],
          }),
        publishDate: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The date (ISO8601 format) the page is to be published at.',
            examples: [null],
          }),
        publishImmediately: z
          .boolean()
          .meta({
            description:
              'Set this to true if you want to be published immediately when the schedule publish endpoint is called, and to ignore the publish_date setting.',
            examples: [null],
          }),
        slug: z
          .string()
          .meta({
            description:
              'The path of the this page. This field is appended to the domain to construct the url of this page.',
            examples: [null],
          }),
        state: z
          .string()
          .max(25)
          .meta({
            description: 'An ENUM descibing the current state of this page.',
            examples: [null],
          }),
        subcategory: z
          .string()
          .meta({
            description:
              'Details the type of page this is. Should always be landing_page or site_page',
            examples: [null],
          }),
        templatePath: z
          .string()
          .meta({
            description: 'String detailing the path of the template used for this page.',
            examples: [null],
          }),
        themeSettingsValues: z
          .record(z.string(), z.object({}).meta({ examples: [null] }))
          .meta({
            description: 'A collection of settings specific to the theme applied to the page.',
            examples: [null],
          }),
        translatedFromId: z
          .string()
          .meta({
            description: 'ID of the primary page this object was translated from.',
            examples: [null],
          }),
        translations: z
          .record(z.string(), ContentLanguageVariationSchema)
          .meta({
            description:
              'A map of translations for the page, each associated with a specific language variation.',
            examples: [null],
          }),
        updated: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The timestamp indicating when the page was last updated.',
            examples: [null],
          }),
        updatedById: z
          .string()
          .meta({ description: 'The ID of the user that updated this page.', examples: [null] }),
        url: z
          .string()
          .meta({
            description: 'A generated field representing the URL of this page.',
            examples: [null],
          }),
        useFeaturedImage: z
          .boolean()
          .meta({
            description: 'Boolean to determine if this page should use a featuredImage.',
            examples: [null],
          }),
        widgetContainers: z
          .record(z.string(), z.object({}).meta({ examples: [null] }))
          .meta({
            description:
              'A data structure containing the data for all the modules inside the containers for this page. This will only be populated if the page has widget containers.',
            examples: [null],
          }),
        widgets: z
          .record(z.string(), z.object({}).meta({ examples: [null] }))
          .meta({
            description: 'A data structure containing the data for all the modules for this page.',
            examples: [null],
          }),
      }),
    )
    .output(PageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsPages202609SitePagesObjectIdDraftPushLive: t.procedure
    .input(z.object({ objectId: z.string().meta({ examples: [null] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsPages202609SitePagesObjectIdDraftReset: t.procedure
    .input(z.object({ objectId: z.string().meta({ examples: [null] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCmsPages202609SitePagesObjectIdRevisions: t.procedure
    .input(
      z.object({
        objectId: z.string().meta({ examples: [null] }),
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        before: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(CollectionResponseWithTotalPageVersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCmsPages202609SitePagesObjectIdRevisionsRevisionId: t.procedure
    .input(
      z.object({
        objectId: z.string().meta({ examples: [null] }),
        revisionId: z.string().meta({ examples: [null] }),
      }),
    )
    .output(PageVersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsPages202609SitePagesObjectIdRevisionsRevisionIdRestore: t.procedure
    .input(
      z.object({
        objectId: z.string().meta({ examples: [null] }),
        revisionId: z.string().meta({ examples: [null] }),
      }),
    )
    .output(PageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsPages202609SitePagesObjectIdRevisionsRevisionIdRestoreToDraft: t.procedure
    .input(
      z.object({
        objectId: z.string().meta({ examples: [null] }),
        revisionId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    )
    .output(PageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
