import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AccountCreateSchema,
  AccountGroupRolesSchema,
  AccountReportSchema,
  AccountSchema,
  ArticleCompletePrivateSchema,
  ArticleConfidentialitySchema,
  ArticleCreateSchema,
  ArticleDOISchema,
  ArticleEmbargoSchema,
  ArticleHandleSchema,
  ArticleSchema,
  ArticleWithProjectSchema,
  AuthorCompleteSchema,
  AuthorSchema,
  CategorySchema,
  CollectionCompletePrivateSchema,
  CollectionCreateSchema,
  CollectionDOISchema,
  CollectionHandleSchema,
  CollectionSchema,
  CreateProjectResponseSchema,
  CurationCommentSchema,
  CurationDetailSchema,
  CurationSchema,
  CustomArticleFieldAddSchema,
  FundingCreateSchema,
  FundingInformationSchema,
  FundingSearchSchema,
  GroupEmbargoOptionsSchema,
  GroupSchema,
  InstitutionAccountsSearchSchema,
  InstitutionSchema,
  LicenseSchema,
  LocationSchema,
  LocationWarningsSchema,
  LocationWarningsUpdateSchema,
  PrivateArticleSearchSchema,
  PrivateAuthorsSearchSchema,
  PrivateCollectionSearchSchema,
  PrivateFileSchema,
  PrivateLinkResponseSchema,
  PrivateLinkSchema,
  ProjectArticleSchema,
  ProjectCollaboratorSchema,
  ProjectCompletePrivateSchema,
  ProjectCreateSchema,
  ProjectNotePrivateSchema,
  ProjectNoteSchema,
  ProjectPrivateSchema,
  ProjectsSearchSchema,
  ResponseMessageSchema,
  RoleSchema,
  ShortAccountSchema,
  ShortCustomFieldSchema,
  TimelineUpdateSchema,
  UserSchema,
} from '../components'

const t = initTRPC.create()

export const accountRouter = t.router({
  getAccount: t.procedure.output(AccountSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAccountArticles: t.procedure
    .input(
      z.object({
        page: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(5000n))
          .exactOptional(),
        page_size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(1000n))
          .default(10n)
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(1000n))
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n).max(5000n))
          .exactOptional(),
      }),
    )
    .output(z.array(ArticleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountArticles: t.procedure
    .input(ArticleCreateSchema)
    .output(LocationWarningsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountArticlesExport: t.procedure
    .input(
      z.object({
        group_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .output(z.array(AccountReportSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountArticlesExport: t.procedure.output(AccountReportSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAccountArticlesSearch: t.procedure
    .input(PrivateArticleSearchSchema)
    .output(z.array(ArticleWithProjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountArticlesArticleId: t.procedure
    .input(
      z.object({
        article_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
      }),
    )
    .output(ArticleCompletePrivateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountArticlesArticleId: t.procedure
    .input(
      z.object({
        article_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
        authors: z
          .array(z.object({}))
          .default([])
          .meta({
            description:
              'List of authors to be associated with the article. The list can contain the following fields: id, name, first_name, last_name, email, orcid_id. If an id is supplied, it will take priority and everything else will be ignored. No more than 10 authors. For adding more authors use the specific authors endpoint.',
            examples: [[{ name: 'John Doe' }, { id: 1000008 }]],
          })
          .exactOptional(),
        categories: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .default([])
          .meta({
            description:
              'List of category ids to be associated with the article(e.g [1, 23, 33, 66])',
            examples: [[1, 10, 11]],
          })
          .exactOptional(),
        categories_by_source_id: z
          .array(z.string())
          .default([])
          .meta({
            description:
              'List of category source ids to be associated with the article, supersedes the categories property',
            examples: [['300204', '400207']],
          })
          .exactOptional(),
        custom_fields: z
          .object({})
          .meta({
            description: 'List of key, values pairs to be associated with the article',
            examples: [{ defined_key: 'value for it' }],
          })
          .exactOptional(),
        custom_fields_list: z
          .array(CustomArticleFieldAddSchema)
          .meta({ description: 'List of custom fields values, supersedes custom_fields parameter' })
          .exactOptional(),
        defined_type: z
          .string()
          .meta({
            description:
              '<b>One of:</b> <code>figure</code> <code>online resource</code> <code>preprint</code> <code>book</code> <code>conference contribution</code> <code>media</code> <code>dataset</code> <code>poster</code> <code>journal contribution</code> <code>presentation</code> <code>thesis</code> <code>software</code>',
            examples: ['media'],
          })
          .exactOptional(),
        description: z
          .string()
          .max(10000)
          .default('')
          .meta({
            description:
              'The article description. In a publisher case, usually this is the remote article description',
            examples: ['Test description of article'],
          })
          .exactOptional(),
        doi: z
          .string()
          .default('')
          .meta({
            description:
              'Not applicable for regular users. In an institutional case, make sure your group supports setting DOIs. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
          })
          .exactOptional(),
        funding: z
          .string()
          .default('')
          .meta({ description: 'Grant number or funding authority' })
          .exactOptional(),
        funding_list: z
          .array(FundingCreateSchema)
          .meta({ description: 'Funding creation / update items' })
          .exactOptional(),
        group_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Not applicable to regular users. This field is reserved to institutions/publishers with access to assign to specific groups',
          })
          .exactOptional(),
        handle: z
          .string()
          .default('')
          .meta({
            description:
              'Not applicable for regular users. In an institutional case, make sure your group supports setting Handles. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
          })
          .exactOptional(),
        is_metadata_record: z
          .boolean()
          .meta({ description: 'True if article has no files', examples: [true] })
          .exactOptional(),
        keywords: z
          .array(z.string())
          .default([])
          .meta({
            description: 'List of tags to be associated with the article. Tags can be used instead',
            examples: [['tag1', 'tag2']],
          })
          .exactOptional(),
        license: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .meta({ description: 'License id for this article.', examples: [1] })
          .exactOptional(),
        metadata_reason: z
          .string()
          .meta({ description: 'Article metadata reason', examples: ['hosted somewhere else'] })
          .exactOptional(),
        references: z
          .array(z.string())
          .default([])
          .meta({
            description:
              'List of links to be associated with the article (e.g ["http://link1", "http://link2", "http://link3"])',
            examples: [['http://figshare.com', 'http://api.figshare.com']],
          })
          .exactOptional(),
        resource_doi: z
          .string()
          .default('')
          .meta({
            description:
              'Not applicable to regular users. In a publisher case, this is the publisher article DOI.',
          })
          .exactOptional(),
        resource_title: z
          .string()
          .default('')
          .meta({
            description:
              'Not applicable to regular users. In a publisher case, this is the publisher article title.',
          })
          .exactOptional(),
        tags: z
          .array(z.string())
          .default([])
          .meta({
            description:
              'List of tags to be associated with the article. Keywords can be used instead',
            examples: [['tag1', 'tag2']],
          })
          .exactOptional(),
        timeline: TimelineUpdateSchema.exactOptional(),
        title: z
          .string()
          .min(3)
          .max(1000)
          .meta({ description: 'Title of article', examples: ['Test article title'] })
          .exactOptional(),
      }),
    )
    .output(LocationWarningsUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountArticlesArticleId: t.procedure
    .input(
      z.object({
        article_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountArticlesArticleIdAuthors: t.procedure
    .input(
      z.object({
        article_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
      }),
    )
    .output(z.array(AuthorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountArticlesArticleIdAuthors: t.procedure
    .input(
      z.object({
        article_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
        authors: z
          .array(z.object({}))
          .meta({
            description:
              'List of authors to be associated with the article. The list can contain the following fields: id, name, first_name, last_name, email, orcid_id. If an id is supplied, it will take priority and everything else will be ignored. No more than 10 authors. For adding more authors use the specific authors endpoint.',
            examples: [[{ id: 12121 }, { id: 34345 }, { name: 'John Doe' }]],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountArticlesArticleIdAuthors: t.procedure
    .input(
      z.object({
        article_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
        authors: z
          .array(z.object({}))
          .meta({
            description:
              'List of authors to be associated with the article. The list can contain the following fields: id, name, first_name, last_name, email, orcid_id. If an id is supplied, it will take priority and everything else will be ignored. No more than 10 authors. For adding more authors use the specific authors endpoint.',
            examples: [[{ id: 12121 }, { id: 34345 }, { name: 'John Doe' }]],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountArticlesArticleIdAuthorsAuthorId: t.procedure
    .input(
      z.object({
        article_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
        author_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountArticlesArticleIdCategories: t.procedure
    .input(
      z.object({
        article_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
      }),
    )
    .output(z.array(CategorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountArticlesArticleIdCategories: t.procedure
    .input(
      z.object({
        article_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
        categories: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'Id of category' }),
          )
          .meta({ description: 'List of category ids', examples: [[1, 10, 11]] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountArticlesArticleIdCategories: t.procedure
    .input(
      z.object({
        article_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
        categories: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'Id of category' }),
          )
          .meta({ description: 'List of category ids', examples: [[1, 10, 11]] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountArticlesArticleIdCategoriesCategoryId: t.procedure
    .input(
      z.object({
        article_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
        category_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountArticlesArticleIdConfidentiality: t.procedure
    .input(
      z.object({
        article_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
      }),
    )
    .output(ArticleConfidentialitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountArticlesArticleIdConfidentiality: t.procedure
    .input(
      z.object({
        article_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
        reason: z.string().meta({ description: 'Reason for confidentiality' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountArticlesArticleIdConfidentiality: t.procedure
    .input(
      z.object({
        article_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountArticlesArticleIdEmbargo: t.procedure
    .input(
      z.object({
        article_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
      }),
    )
    .output(ArticleEmbargoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountArticlesArticleIdEmbargo: t.procedure
    .input(
      z.object({
        article_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
        embargo_date: z
          .string()
          .meta({
            description:
              "Date when the embargo expires and the article gets published, '0' value will set up permanent embargo",
            examples: ['2018-05-22T04:04:04'],
          }),
        embargo_options: z
          .array(z.object({}))
          .meta({
            description:
              "List of embargo permissions to be associated with the article. The list must contain `id` and can also contain `group_ids`(a field that only applies to 'logged_in' permissions). The new list replaces old options in the database, and an empty list removes all permissions for this article. Administration permission has to be set up alone but logged in and IP range permissions can be set up together.",
            examples: [[{ id: 1321 }, { id: 3345 }, { group_ids: [4332, 5433, 678], id: 54621 }]],
          })
          .exactOptional(),
        embargo_reason: z
          .string()
          .meta({ description: 'Reason for setting embargo', examples: [''] })
          .exactOptional(),
        embargo_title: z
          .string()
          .meta({ description: 'Title for embargo', examples: ['File(s) under embargo'] })
          .exactOptional(),
        embargo_type: z
          .enum(['article', 'file'])
          .meta({
            description:
              'Embargo can be enabled at the article or the file level. Possible values: article, file',
            examples: ['file'],
          }),
        is_embargoed: z.boolean().meta({ description: 'Embargo status', examples: [true] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountArticlesArticleIdEmbargo: t.procedure
    .input(
      z.object({
        article_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountArticlesArticleIdFiles: t.procedure
    .input(
      z.object({
        article_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
      }),
    )
    .output(z.array(PrivateFileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountArticlesArticleIdFiles: t.procedure
    .input(
      z.object({
        article_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
        link: z
          .string()
          .meta({
            description: 'Url for an existing file that will not be uploaded to Figshare',
            examples: ['http://figshare.com/file.txt'],
          })
          .exactOptional(),
        md5: z
          .string()
          .meta({
            description: 'MD5 sum pre-computed on client side.',
            examples: ['6c16e6e7d7587bd078e5117dda01d565'],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'File name including the extension; can be omitted only for linked files.',
            examples: ['test.py'],
          })
          .exactOptional(),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'File size in bytes; can be omitted only for linked files.',
            examples: [70],
          })
          .exactOptional(),
      }),
    )
    .output(LocationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountArticlesArticleIdFilesFileId: t.procedure
    .input(
      z.object({
        article_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
        file_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
      }),
    )
    .output(PrivateFileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountArticlesArticleIdFilesFileId: t.procedure
    .input(
      z.object({
        article_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
        file_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountArticlesArticleIdFilesFileId: t.procedure
    .input(
      z.object({
        article_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
        file_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountArticlesArticleIdPrivateLinks: t.procedure
    .input(
      z.object({
        article_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
      }),
    )
    .output(z.array(PrivateLinkSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountArticlesArticleIdPrivateLinks: t.procedure
    .input(
      z.object({
        article_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
        expires_date: z
          .string()
          .meta({
            description:
              'Date when this private link should expire - optional. By default private links expire in 365 days.',
            examples: ['2018-02-22 22:22:22'],
          })
          .exactOptional(),
        read_only: z
          .boolean()
          .meta({
            description:
              'Optional, default true. Set to false to give private link users editing rights for this collection.',
            examples: [true],
          })
          .exactOptional(),
      }),
    )
    .output(PrivateLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountArticlesArticleIdPrivateLinksLinkId: t.procedure
    .input(
      z.object({
        article_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
        link_id: z.string(),
        expires_date: z
          .string()
          .meta({
            description:
              'Date when this private link should expire - optional. By default private links expire in 365 days.',
            examples: ['2018-02-22 22:22:22'],
          })
          .exactOptional(),
        read_only: z
          .boolean()
          .meta({
            description:
              'Optional, default true. Set to false to give private link users editing rights for this collection.',
            examples: [true],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountArticlesArticleIdPrivateLinksLinkId: t.procedure
    .input(
      z.object({
        article_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
        link_id: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountArticlesArticleIdPublish: t.procedure
    .input(
      z.object({
        article_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
      }),
    )
    .output(LocationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountArticlesArticleIdReserveDoi: t.procedure
    .input(
      z.object({
        article_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
      }),
    )
    .output(ArticleDOISchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountArticlesArticleIdReserveHandle: t.procedure
    .input(
      z.object({
        article_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
      }),
    )
    .output(ArticleHandleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountArticlesArticleIdResource: t.procedure
    .input(
      z.object({
        article_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
        doi: z.string().default('').meta({ description: 'DOI of resource item' }).exactOptional(),
        id: z
          .string()
          .max(255)
          .default('')
          .meta({ description: 'ID of resource item', examples: ['aaaa23512'] })
          .exactOptional(),
        link: z
          .string()
          .max(255)
          .default('')
          .meta({ description: 'Link of resource item', examples: ['https://docs.figshare.com'] })
          .exactOptional(),
        status: z
          .string()
          .max(100)
          .default('')
          .meta({ description: 'Status of resource item', examples: ['frozen'] })
          .exactOptional(),
        title: z
          .string()
          .max(1000)
          .default('')
          .meta({ description: 'Title of resource item', examples: ['Test title'] })
          .exactOptional(),
        version: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .meta({ description: 'Version of resource item', examples: [1] })
          .exactOptional(),
      }),
    )
    .output(LocationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountArticlesArticleIdVersionsVersionId: t.procedure
    .input(
      z.object({
        article_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
        version_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
        authors: z
          .array(z.object({}))
          .default([])
          .meta({
            description:
              'List of authors to be associated with the article. The list can contain the following fields: id, name, first_name, last_name, email, orcid_id. If an id is supplied, it will take priority and everything else will be ignored. No more than 10 authors. For adding more authors use the specific authors endpoint.',
            examples: [[{ name: 'John Doe' }, { id: 1000008 }]],
          })
          .exactOptional(),
        categories: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .default([])
          .meta({
            description:
              'List of category ids to be associated with the article(e.g [1, 23, 33, 66])',
            examples: [[1, 10, 11]],
          })
          .exactOptional(),
        categories_by_source_id: z
          .array(z.string())
          .default([])
          .meta({
            description:
              'List of category source ids to be associated with the article, supersedes the categories property',
            examples: [['300204', '400207']],
          })
          .exactOptional(),
        custom_fields: z
          .object({})
          .meta({
            description: 'List of key, values pairs to be associated with the article',
            examples: [{ defined_key: 'value for it' }],
          })
          .exactOptional(),
        custom_fields_list: z
          .array(CustomArticleFieldAddSchema)
          .meta({ description: 'List of custom fields values, supersedes custom_fields parameter' })
          .exactOptional(),
        defined_type: z
          .string()
          .meta({
            description:
              '<b>One of:</b> <code>figure</code> <code>online resource</code> <code>preprint</code> <code>book</code> <code>conference contribution</code> <code>media</code> <code>dataset</code> <code>poster</code> <code>journal contribution</code> <code>presentation</code> <code>thesis</code> <code>software</code>',
            examples: ['media'],
          })
          .exactOptional(),
        description: z
          .string()
          .max(10000)
          .default('')
          .meta({
            description:
              'The article description. In a publisher case, usually this is the remote article description',
            examples: ['Test description of article'],
          })
          .exactOptional(),
        doi: z
          .string()
          .default('')
          .meta({
            description:
              'Not applicable for regular users. In an institutional case, make sure your group supports setting DOIs. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
          })
          .exactOptional(),
        funding: z
          .string()
          .default('')
          .meta({ description: 'Grant number or funding authority' })
          .exactOptional(),
        funding_list: z
          .array(FundingCreateSchema)
          .meta({ description: 'Funding creation / update items' })
          .exactOptional(),
        group_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Not applicable to regular users. This field is reserved to institutions/publishers with access to assign to specific groups',
          })
          .exactOptional(),
        handle: z
          .string()
          .default('')
          .meta({
            description:
              'Not applicable for regular users. In an institutional case, make sure your group supports setting Handles. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
          })
          .exactOptional(),
        is_metadata_record: z
          .boolean()
          .meta({ description: 'True if article has no files', examples: [true] })
          .exactOptional(),
        keywords: z
          .array(z.string())
          .default([])
          .meta({
            description: 'List of tags to be associated with the article. Tags can be used instead',
            examples: [['tag1', 'tag2']],
          })
          .exactOptional(),
        license: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .meta({ description: 'License id for this article.', examples: [1] })
          .exactOptional(),
        metadata_reason: z
          .string()
          .meta({ description: 'Article metadata reason', examples: ['hosted somewhere else'] })
          .exactOptional(),
        references: z
          .array(z.string())
          .default([])
          .meta({
            description:
              'List of links to be associated with the article (e.g ["http://link1", "http://link2", "http://link3"])',
            examples: [['http://figshare.com', 'http://api.figshare.com']],
          })
          .exactOptional(),
        resource_doi: z
          .string()
          .default('')
          .meta({
            description:
              'Not applicable to regular users. In a publisher case, this is the publisher article DOI.',
          })
          .exactOptional(),
        resource_title: z
          .string()
          .default('')
          .meta({
            description:
              'Not applicable to regular users. In a publisher case, this is the publisher article title.',
          })
          .exactOptional(),
        tags: z
          .array(z.string())
          .default([])
          .meta({
            description:
              'List of tags to be associated with the article. Keywords can be used instead',
            examples: [['tag1', 'tag2']],
          })
          .exactOptional(),
        timeline: TimelineUpdateSchema.exactOptional(),
        title: z
          .string()
          .min(3)
          .max(1000)
          .meta({ description: 'Title of article', examples: ['Test article title'] })
          .exactOptional(),
      }),
    )
    .output(LocationWarningsUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountArticlesArticleIdVersionsVersionIdUpdateThumb: t.procedure
    .input(
      z.object({
        article_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
        version_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
        file_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'File ID', examples: [123] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountAuthorsSearch: t.procedure
    .input(PrivateAuthorsSearchSchema)
    .output(z.array(AuthorSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountAuthorsAuthorId: t.procedure
    .input(
      z.object({
        author_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
      }),
    )
    .output(AuthorCompleteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountCategories: t.procedure.output(z.array(CategorySchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAccountCollections: t.procedure
    .input(
      z.object({
        page: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(5000n))
          .exactOptional(),
        page_size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(1000n))
          .default(10n)
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(1000n))
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n).max(5000n))
          .exactOptional(),
        order: z
          .enum(['published_date', 'modified_date', 'views', 'shares', 'cites'])
          .default('published_date')
          .exactOptional(),
        order_direction: z.enum(['asc', 'desc']).default('desc').exactOptional(),
      }),
    )
    .output(z.array(CollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountCollections: t.procedure
    .input(CollectionCreateSchema)
    .output(LocationWarningsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountCollectionsSearch: t.procedure
    .input(PrivateCollectionSearchSchema)
    .output(z.array(CollectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountCollectionsCollectionId: t.procedure
    .input(
      z.object({
        collection_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
      }),
    )
    .output(CollectionCompletePrivateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountCollectionsCollectionId: t.procedure
    .input(
      z.object({
        collection_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
        articles: z
          .array(z.int())
          .meta({
            description: 'List of articles to be associated with the collection',
            examples: [[2000001, 2000005]],
          })
          .exactOptional(),
        authors: z
          .array(z.object({}))
          .default([])
          .meta({
            description:
              'List of authors to be associated with the collection. The list can contain the following fields: id, name, first_name, last_name, email, orcid_id. If an id is supplied, it will take priority and everything else will be ignored. No more than 10 authors. For adding more authors use the specific authors endpoint.',
            examples: [[{ name: 'John Doe' }, { id: 20005 }]],
          })
          .exactOptional(),
        categories: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .default([])
          .meta({
            description:
              'List of category ids to be associated with the collection (e.g [1, 23, 33, 66])',
            examples: [[1, 10, 11]],
          })
          .exactOptional(),
        categories_by_source_id: z
          .array(z.string())
          .default([])
          .meta({
            description:
              'List of category source ids to be associated with the article, supersedes the categories property',
            examples: [['300204', '400207']],
          })
          .exactOptional(),
        custom_fields: z
          .object({})
          .meta({
            description: 'List of key, values pairs to be associated with the collection',
            examples: [{ defined_key: 'value for it' }],
          })
          .exactOptional(),
        custom_fields_list: z
          .array(CustomArticleFieldAddSchema)
          .meta({ description: 'List of custom fields values, supersedes custom_fields parameter' })
          .exactOptional(),
        description: z
          .string()
          .max(10000)
          .default('')
          .meta({
            description:
              'The collection description. In a publisher case, usually this is the remote collection description',
            examples: ['Test description of collection'],
          })
          .exactOptional(),
        doi: z
          .string()
          .default('')
          .meta({
            description:
              'Not applicable for regular users. In an institutional case, make sure your group supports setting DOIs. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
          })
          .exactOptional(),
        funding: z
          .string()
          .default('')
          .meta({ description: 'Grant number or funding authority' })
          .exactOptional(),
        funding_list: z
          .array(FundingCreateSchema)
          .meta({ description: 'Funding creation / update items' })
          .exactOptional(),
        group_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Not applicable to regular users. This field is reserved to institutions/publishers with access to assign to specific groups',
          })
          .exactOptional(),
        handle: z
          .string()
          .default('')
          .meta({
            description:
              'Not applicable for regular users. In an institutional case, make sure your group supports setting Handles. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
          })
          .exactOptional(),
        keywords: z
          .array(z.string())
          .default([])
          .meta({
            description:
              'List of tags to be associated with the collection. Tags can be used instead',
            examples: [['tag1', 'tag2']],
          })
          .exactOptional(),
        references: z
          .array(z.string())
          .default([])
          .meta({
            description:
              'List of links to be associated with the collection (e.g ["http://link1", "http://link2", "http://link3"])',
            examples: [['http://figshare.com', 'http://api.figshare.com']],
          })
          .exactOptional(),
        resource_doi: z
          .string()
          .default('')
          .meta({
            description:
              'Not applicable to regular users. In a publisher case, this is the publisher article DOI.',
          })
          .exactOptional(),
        resource_id: z
          .string()
          .meta({
            description:
              'Not applicable to regular users. In a publisher case, this is the publisher article id',
          })
          .exactOptional(),
        resource_link: z
          .string()
          .meta({
            description:
              'Not applicable to regular users. In a publisher case, this is the publisher article link',
          })
          .exactOptional(),
        resource_title: z
          .string()
          .default('')
          .meta({
            description:
              'Not applicable to regular users. In a publisher case, this is the publisher article title.',
          })
          .exactOptional(),
        resource_version: z
          .int()
          .meta({
            description:
              'Not applicable to regular users. In a publisher case, this is the publisher article version',
          })
          .exactOptional(),
        tags: z
          .array(z.string())
          .default([])
          .meta({
            description:
              'List of tags to be associated with the collection. Keywords can be used instead',
            examples: [['tag1', 'tag2']],
          })
          .exactOptional(),
        timeline: TimelineUpdateSchema.exactOptional(),
        title: z
          .string()
          .min(3)
          .max(1000)
          .meta({ description: 'Title of collection', examples: ['Test collection title'] })
          .exactOptional(),
      }),
    )
    .output(LocationWarningsUpdateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountCollectionsCollectionId: t.procedure
    .input(
      z.object({
        collection_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountCollectionsCollectionIdArticles: t.procedure
    .input(
      z.object({
        collection_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
        page: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(5000n))
          .exactOptional(),
        page_size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(1000n))
          .default(10n)
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(1000n))
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n).max(5000n))
          .exactOptional(),
      }),
    )
    .output(z.array(ArticleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountCollectionsCollectionIdArticles: t.procedure
    .input(
      z.object({
        collection_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
        articles: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'Id of article' }),
          )
          .meta({ description: 'List of article ids', examples: [[2000003, 2000004]] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountCollectionsCollectionIdArticles: t.procedure
    .input(
      z.object({
        collection_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
        articles: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'Id of article' }),
          )
          .meta({ description: 'List of article ids', examples: [[2000003, 2000004]] }),
      }),
    )
    .output(LocationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountCollectionsCollectionIdArticlesArticleId: t.procedure
    .input(
      z.object({
        collection_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
        article_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountCollectionsCollectionIdAuthors: t.procedure
    .input(
      z.object({
        collection_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
      }),
    )
    .output(z.array(AuthorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountCollectionsCollectionIdAuthors: t.procedure
    .input(
      z.object({
        collection_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
        authors: z
          .array(z.object({}))
          .meta({
            description:
              'List of authors to be associated with the article. The list can contain the following fields: id, name, first_name, last_name, email, orcid_id. If an id is supplied, it will take priority and everything else will be ignored. No more than 10 authors. For adding more authors use the specific authors endpoint.',
            examples: [[{ id: 12121 }, { id: 34345 }, { name: 'John Doe' }]],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountCollectionsCollectionIdAuthors: t.procedure
    .input(
      z.object({
        collection_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
        authors: z
          .array(z.object({}))
          .meta({
            description:
              'List of authors to be associated with the article. The list can contain the following fields: id, name, first_name, last_name, email, orcid_id. If an id is supplied, it will take priority and everything else will be ignored. No more than 10 authors. For adding more authors use the specific authors endpoint.',
            examples: [[{ id: 12121 }, { id: 34345 }, { name: 'John Doe' }]],
          }),
      }),
    )
    .output(LocationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountCollectionsCollectionIdAuthorsAuthorId: t.procedure
    .input(
      z.object({
        collection_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
        author_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountCollectionsCollectionIdCategories: t.procedure
    .input(
      z.object({
        collection_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
      }),
    )
    .output(z.array(CategorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountCollectionsCollectionIdCategories: t.procedure
    .input(
      z.object({
        collection_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
        categories: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'Id of category' }),
          )
          .meta({ description: 'List of category ids', examples: [[1, 10, 11]] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountCollectionsCollectionIdCategories: t.procedure
    .input(
      z.object({
        collection_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
        categories: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'Id of category' }),
          )
          .meta({ description: 'List of category ids', examples: [[1, 10, 11]] }),
      }),
    )
    .output(LocationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountCollectionsCollectionIdCategoriesCategoryId: t.procedure
    .input(
      z.object({
        collection_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
        category_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountCollectionsCollectionIdPrivateLinks: t.procedure
    .input(
      z.object({
        collection_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
      }),
    )
    .output(z.array(PrivateLinkSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountCollectionsCollectionIdPrivateLinks: t.procedure
    .input(
      z.object({
        collection_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
        expires_date: z
          .string()
          .meta({
            description:
              'Date when this private link should expire - optional. By default private links expire in 365 days.',
            examples: ['2018-02-22 22:22:22'],
          })
          .exactOptional(),
        read_only: z
          .boolean()
          .meta({
            description:
              'Optional, default true. Set to false to give private link users editing rights for this collection.',
            examples: [true],
          })
          .exactOptional(),
      }),
    )
    .output(PrivateLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountCollectionsCollectionIdPrivateLinksLinkId: t.procedure
    .input(
      z.object({
        collection_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
        link_id: z.string(),
        expires_date: z
          .string()
          .meta({
            description:
              'Date when this private link should expire - optional. By default private links expire in 365 days.',
            examples: ['2018-02-22 22:22:22'],
          })
          .exactOptional(),
        read_only: z
          .boolean()
          .meta({
            description:
              'Optional, default true. Set to false to give private link users editing rights for this collection.',
            examples: [true],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountCollectionsCollectionIdPrivateLinksLinkId: t.procedure
    .input(
      z.object({
        collection_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
        link_id: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountCollectionsCollectionIdPublish: t.procedure
    .input(
      z.object({
        collection_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
      }),
    )
    .output(LocationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountCollectionsCollectionIdReserveDoi: t.procedure
    .input(
      z.object({
        collection_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
      }),
    )
    .output(CollectionDOISchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountCollectionsCollectionIdReserveHandle: t.procedure
    .input(
      z.object({
        collection_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
      }),
    )
    .output(CollectionHandleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountCollectionsCollectionIdResource: t.procedure
    .input(
      z.object({
        collection_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
        doi: z.string().default('').meta({ description: 'DOI of resource item' }).exactOptional(),
        id: z
          .string()
          .max(255)
          .default('')
          .meta({ description: 'ID of resource item', examples: ['aaaa23512'] })
          .exactOptional(),
        link: z
          .string()
          .max(255)
          .default('')
          .meta({ description: 'Link of resource item', examples: ['https://docs.figshare.com'] })
          .exactOptional(),
        status: z
          .string()
          .max(100)
          .default('')
          .meta({ description: 'Status of resource item', examples: ['frozen'] })
          .exactOptional(),
        title: z
          .string()
          .max(1000)
          .default('')
          .meta({ description: 'Title of resource item', examples: ['Test title'] })
          .exactOptional(),
        version: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .meta({ description: 'Version of resource item', examples: [1] })
          .exactOptional(),
      }),
    )
    .output(LocationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountFundingSearch: t.procedure
    .input(FundingSearchSchema)
    .output(z.array(FundingInformationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountInstitution: t.procedure.output(InstitutionSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAccountInstitutionAccounts: t.procedure
    .input(
      z.object({
        page: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(5000n))
          .exactOptional(),
        page_size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(1000n))
          .default(10n)
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(1000n))
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n).max(5000n))
          .exactOptional(),
        is_active: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n).max(1n))
          .exactOptional(),
        institution_user_id: z.string().exactOptional(),
        email: z.string().exactOptional(),
        id_lte: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .exactOptional(),
        id_gte: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .exactOptional(),
      }),
    )
    .output(z.array(ShortAccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountInstitutionAccounts: t.procedure.input(AccountCreateSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAccountInstitutionAccountsSearch: t.procedure
    .input(InstitutionAccountsSearchSchema)
    .output(z.array(ShortAccountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountInstitutionAccountsAccountId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
        group_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Not applicable to regular users. This field is reserved to institutions/publishers with access to assign to specific groups',
          }),
        is_active: z.boolean().meta({ description: 'Is account active' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountInstitutionArticles: t.procedure
    .input(
      z.object({
        page: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(5000n))
          .exactOptional(),
        page_size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(1000n))
          .default(10n)
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(1000n))
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n).max(5000n))
          .exactOptional(),
        order: z
          .enum(['published_date', 'modified_date', 'views', 'shares', 'downloads', 'cites'])
          .default('published_date')
          .exactOptional(),
        order_direction: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        published_since: z.string().exactOptional(),
        modified_since: z.string().exactOptional(),
        status: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        resource_doi: z.string().exactOptional(),
        item_type: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .output(z.array(ArticleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountInstitutionCustomFields: t.procedure
    .input(
      z.object({
        group_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .output(z.array(ShortCustomFieldSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountInstitutionCustomFieldsCustomFieldIdItemsUpload: t.procedure
    .input(
      z.object({
        custom_field_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
      }),
    )
    .output(z.object({}).meta({ examples: [{ code: 200, message: 'OK' }] }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountInstitutionEmbargoOptions: t.procedure
    .output(z.array(GroupEmbargoOptionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountInstitutionGroups: t.procedure.output(z.array(GroupSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAccountInstitutionGroupsGroupIdEmbargoOptions: t.procedure
    .input(
      z.object({
        group_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
      }),
    )
    .output(z.array(GroupEmbargoOptionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountInstitutionReviewCurationId: t.procedure
    .input(
      z.object({
        curation_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
      }),
    )
    .output(CurationDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountInstitutionReviewCurationIdComments: t.procedure
    .input(
      z.object({
        curation_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(1000n))
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n).max(5000n))
          .exactOptional(),
      }),
    )
    .output(CurationCommentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountInstitutionReviewCurationIdComments: t.procedure
    .input(
      z.object({
        curation_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
        text: z
          .string()
          .min(1)
          .max(2000)
          .meta({ description: 'The contents/value of the comment' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountInstitutionReviews: t.procedure
    .input(
      z.object({
        group_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .exactOptional(),
        article_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .exactOptional(),
        status: z.enum(['pending', 'approved', 'rejected', 'closed']).exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(1000n))
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n).max(5000n))
          .exactOptional(),
      }),
    )
    .output(CurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountInstitutionRoles: t.procedure.output(z.array(RoleSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAccountInstitutionRolesAccountId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
      }),
    )
    .output(AccountGroupRolesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountInstitutionRolesAccountId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountInstitutionRolesAccountIdGroupIdRoleId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
        group_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
        role_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountInstitutionUsersAccountId: t.procedure
    .input(
      z.object({
        account_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
      }),
    )
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountLicenses: t.procedure.output(z.array(LicenseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAccountProjects: t.procedure
    .input(
      z.object({
        page: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(5000n))
          .exactOptional(),
        page_size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(1000n))
          .default(10n)
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(1000n))
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n).max(5000n))
          .exactOptional(),
        order: z
          .enum(['published_date', 'modified_date', 'views'])
          .default('published_date')
          .exactOptional(),
        order_direction: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        storage: z.enum(['group', 'individual']).exactOptional(),
        roles: z.string().exactOptional(),
      }),
    )
    .output(z.array(ProjectPrivateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountProjects: t.procedure
    .input(ProjectCreateSchema)
    .output(CreateProjectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountProjectsSearch: t.procedure
    .input(ProjectsSearchSchema)
    .output(z.array(ProjectPrivateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountProjectsProjectId: t.procedure
    .input(
      z.object({
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
      }),
    )
    .output(ProjectCompletePrivateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountProjectsProjectId: t.procedure
    .input(
      z.object({
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
        custom_fields: z
          .object({})
          .meta({
            description: 'List of key, values pairs to be associated with the project',
            examples: [{ defined_key: 'value for it' }],
          })
          .exactOptional(),
        custom_fields_list: z
          .array(CustomArticleFieldAddSchema)
          .meta({ description: 'List of custom fields values, supersedes custom_fields parameter' })
          .exactOptional(),
        description: z
          .string()
          .max(10000)
          .meta({ description: 'Project description', examples: ['project description'] })
          .exactOptional(),
        funding: z
          .string()
          .meta({
            description:
              'Grant number or organization(s) that funded this project. Up to 2000 characters permitted.',
            examples: [''],
          })
          .exactOptional(),
        funding_list: z
          .array(FundingCreateSchema)
          .meta({ description: 'Funding creation / update items' })
          .exactOptional(),
        title: z
          .string()
          .min(3)
          .max(1000)
          .meta({
            description: 'The title for this project - mandatory. 3 - 1000 characters.',
            examples: ['project title'],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountProjectsProjectId: t.procedure
    .input(
      z.object({
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountProjectsProjectIdArticles: t.procedure
    .input(
      z.object({
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
        page: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(5000n))
          .exactOptional(),
        page_size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(1000n))
          .default(10n)
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(1000n))
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n).max(5000n))
          .exactOptional(),
      }),
    )
    .output(z.array(ArticleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountProjectsProjectIdArticles: t.procedure
    .input(
      z.object({
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
        page: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(5000n))
          .exactOptional(),
        page_size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(1000n))
          .default(10n)
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(1000n))
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n).max(5000n))
          .exactOptional(),
        authors: z
          .array(z.object({}))
          .default([])
          .meta({
            description:
              'List of authors to be associated with the article. The list can contain the following fields: id, name, first_name, last_name, email, orcid_id. If an id is supplied, it will take priority and everything else will be ignored. No more than 10 authors. For adding more authors use the specific authors endpoint.',
            examples: [[{ name: 'John Doe' }, { id: 1000008 }]],
          })
          .exactOptional(),
        categories: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .default([])
          .meta({
            description:
              'List of category ids to be associated with the article(e.g [1, 23, 33, 66])',
            examples: [[1, 10, 11]],
          })
          .exactOptional(),
        categories_by_source_id: z
          .array(z.string())
          .default([])
          .meta({
            description:
              'List of category source ids to be associated with the article, supersedes the categories property',
            examples: [['300204', '400207']],
          })
          .exactOptional(),
        custom_fields: z
          .object({})
          .meta({
            description: 'List of key, values pairs to be associated with the article',
            examples: [{ defined_key: 'value for it' }],
          })
          .exactOptional(),
        custom_fields_list: z
          .array(CustomArticleFieldAddSchema)
          .meta({ description: 'List of custom fields values, supersedes custom_fields parameter' })
          .exactOptional(),
        defined_type: z
          .string()
          .meta({
            description:
              '<b>One of:</b> <code>figure</code> <code>online resource</code> <code>preprint</code> <code>book</code> <code>conference contribution</code> <code>media</code> <code>dataset</code> <code>poster</code> <code>journal contribution</code> <code>presentation</code> <code>thesis</code> <code>software</code>',
            examples: ['media'],
          })
          .exactOptional(),
        description: z
          .string()
          .max(10000)
          .default('')
          .meta({
            description:
              'The article description. In a publisher case, usually this is the remote article description',
            examples: ['Test description of article'],
          })
          .exactOptional(),
        doi: z
          .string()
          .default('')
          .meta({
            description:
              'Not applicable for regular users. In an institutional case, make sure your group supports setting DOIs. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
          })
          .exactOptional(),
        funding: z
          .string()
          .default('')
          .meta({ description: 'Grant number or funding authority' })
          .exactOptional(),
        funding_list: z
          .array(FundingCreateSchema)
          .meta({ description: 'Funding creation / update items' })
          .exactOptional(),
        handle: z
          .string()
          .default('')
          .meta({
            description:
              'Not applicable for regular users. In an institutional case, make sure your group supports setting Handles. This setting is applied by figshare via opening a ticket through our support/helpdesk system.',
          })
          .exactOptional(),
        keywords: z
          .array(z.string())
          .default([])
          .meta({
            description: 'List of tags to be associated with the article. Tags can be used instead',
            examples: [['tag1', 'tag2']],
          })
          .exactOptional(),
        license: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .meta({ description: 'License id for this article.', examples: [1] })
          .exactOptional(),
        references: z
          .array(z.string())
          .default([])
          .meta({
            description:
              'List of links to be associated with the article (e.g ["http://link1", "http://link2", "http://link3"])',
            examples: [['http://figshare.com', 'http://api.figshare.com']],
          })
          .exactOptional(),
        resource_doi: z
          .string()
          .default('')
          .meta({
            description:
              'Not applicable to regular users. In a publisher case, this is the publisher article DOI.',
          })
          .exactOptional(),
        resource_title: z
          .string()
          .default('')
          .meta({
            description:
              'Not applicable to regular users. In a publisher case, this is the publisher article title.',
          })
          .exactOptional(),
        tags: z
          .array(z.string())
          .default([])
          .meta({
            description:
              'List of tags to be associated with the article. Keywords can be used instead',
            examples: [['tag1', 'tag2']],
          })
          .exactOptional(),
        timeline: TimelineUpdateSchema.exactOptional(),
        title: z
          .string()
          .min(3)
          .max(1000)
          .meta({ description: 'Title of article', examples: ['Test article title'] }),
      }),
    )
    .output(LocationWarningsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountProjectsProjectIdArticlesArticleId: t.procedure
    .input(
      z.object({
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
        article_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
      }),
    )
    .output(ProjectArticleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountProjectsProjectIdArticlesArticleId: t.procedure
    .input(
      z.object({
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
        article_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountProjectsProjectIdArticlesArticleIdFiles: t.procedure
    .input(
      z.object({
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
        article_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
      }),
    )
    .output(z.array(PrivateFileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountProjectsProjectIdArticlesArticleIdFilesFileId: t.procedure
    .input(
      z.object({
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
        article_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
        file_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
      }),
    )
    .output(PrivateFileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountProjectsProjectIdCollaborators: t.procedure
    .input(
      z.object({
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
      }),
    )
    .output(z.array(ProjectCollaboratorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountProjectsProjectIdCollaborators: t.procedure
    .input(
      z.object({
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
        comment: z
          .string()
          .meta({
            description: 'Text sent when inviting the user to the project',
            examples: ['hey'],
          })
          .exactOptional(),
        email: z
          .string()
          .meta({ description: 'Collaborator email', examples: ['user@domain.com'] })
          .exactOptional(),
        role_name: z
          .enum(['viewer', 'collaborator'])
          .meta({
            description: 'Role of the the collaborator inside the project',
            examples: ['viewer'],
          }),
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'User id of the collaborator', examples: [100008] })
          .exactOptional(),
      }),
    )
    .output(ResponseMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountProjectsProjectIdCollaboratorsUserId: t.procedure
    .input(
      z.object({
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountProjectsProjectIdLeave: t.procedure
    .input(
      z.object({
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountProjectsProjectIdNotes: t.procedure
    .input(
      z.object({
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
        page: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(5000n))
          .exactOptional(),
        page_size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(1000n))
          .default(10n)
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(1000n))
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n).max(5000n))
          .exactOptional(),
      }),
    )
    .output(z.array(ProjectNoteSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountProjectsProjectIdNotes: t.procedure
    .input(
      z.object({
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
        text: z
          .string()
          .min(3)
          .meta({ description: 'Text of the note', examples: ['note to remember'] }),
      }),
    )
    .output(LocationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountProjectsProjectIdNotesNoteId: t.procedure
    .input(
      z.object({
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
        note_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
      }),
    )
    .output(ProjectNotePrivateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountProjectsProjectIdNotesNoteId: t.procedure
    .input(
      z.object({
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
        note_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
        text: z
          .string()
          .min(3)
          .meta({ description: 'Text of the note', examples: ['note to remember'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountProjectsProjectIdNotesNoteId: t.procedure
    .input(
      z.object({
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
        note_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountProjectsProjectIdPublish: t.procedure
    .input(
      z.object({
        project_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
      }),
    )
    .output(ResponseMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
