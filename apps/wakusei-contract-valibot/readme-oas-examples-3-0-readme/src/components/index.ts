import * as v from 'valibot'

export const BaseErrorSchema = v.partial(
  v.object({
    error: v.pipe(v.string(), v.description('An error code unique to the error received.')),
    message: v.pipe(v.string(), v.description('The reason why the error occured.')),
    suggestion: v.pipe(
      v.string(),
      v.description('A helpful suggestion for how to alleviate the error.'),
    ),
    docs: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description(
        'A [ReadMe Metrics](https://readme.com/metrics/) log URL where you can see more information the request that you made. If we have metrics URLs unavailable for your request, this URL will be a URL to our API Reference.',
      ),
      v.metadata({
        examples: ['https://docs.readme.com/logs/6883d0ee-cf79-447a-826f-a48f7d5bdf5f'],
      }),
    ),
    help: v.pipe(
      v.string(),
      v.description(
        'Information on where you can receive additional assistance from our wonderful support team.',
      ),
      v.metadata({ examples: ['If you need help, email support@readme.io'] }),
    ),
    poem: v.pipe(
      v.array(v.string()),
      v.description('A short poem we wrote you about your error.'),
      v.metadata({
        examples: [
          [
            "If you're seeing this error,",
            "Things didn't quite go the way we hoped.",
            'When we tried to process your request,',
            "Maybe trying again it'll work—who knows!",
          ],
        ],
      }),
    ),
  }),
)

export type BaseErrorSchema = v.InferOutput<typeof BaseErrorSchema>

export const ApplySchema = v.object({
  name: v.pipe(
    v.optional(v.pipe(v.string(), v.minCodePoints(1)), 'Your Name'),
    v.description('Your full name'),
  ),
  email: v.pipe(
    v.optional(v.pipe(v.string(), v.email()), 'you@example.com'),
    v.description('A valid email we can reach you at.'),
  ),
  job: v.pipe(
    v.optional(
      v.picklist([
        'Front End Engineer',
        'Full Stack Engineer',
        'Head of Product',
        'Head of Solutions Engineering',
        'Product Designer',
      ]),
      'Front End Engineer',
    ),
    v.description("The job you're looking to apply for (https://readme.com/careers)."),
  ),
  pronouns: v.optional(
    v.pipe(v.string(), v.description('Learn more at https://lgbtlifecenter.org/pronouns/')),
  ),
  linkedin: v.optional(
    v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('What have you been up to the past few years?'),
    ),
  ),
  github: v.optional(
    v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('Or Bitbucket, Gitlab or anywhere else your code is hosted!'),
    ),
  ),
  coverLetter: v.optional(v.pipe(v.string(), v.description('What should we know about you?'))),
  dontReallyApply: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Want to play with the API but not actually apply? Set this to true.'),
  ),
})

export type ApplySchema = v.InferOutput<typeof ApplySchema>

export const CategorySchema = v.object({
  title: v.optional(
    v.pipe(
      v.string(),
      v.description('A short title for the category. This is what will show in the sidebar.'),
    ),
  ),
  type: v.pipe(
    v.optional(v.picklist(['reference', 'guide']), 'guide'),
    v.description(
      'A category can be part of your reference or guide documentation, which is determined by this field.',
    ),
  ),
})

export type CategorySchema = v.InferOutput<typeof CategorySchema>

export const ChangelogSchema = v.object({
  title: v.pipe(v.string(), v.description('Title of the changelog.')),
  type: v.optional(v.picklist(['', 'added', 'fixed', 'improved', 'deprecated', 'removed']), ''),
  body: v.pipe(v.string(), v.description('Body content of the changelog.')),
  hidden: v.pipe(v.optional(v.boolean(), true), v.description('Visibility of the changelog.')),
})

export type ChangelogSchema = v.InferOutput<typeof ChangelogSchema>

export const CondensedProjectDataSchema = v.partial(
  v.object({
    name: v.string(),
    subdomain: v.string(),
    jwtSecret: v.string(),
    baseUrl: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description(
        'The base URL for the project. If the project is not running under a custom domain, it will be `https://projectSubdomain.readme.io`, otherwise it can either be or `https://example.com` or, in the case of an enterprise child project `https://example.com/projectSubdomain`.',
      ),
    ),
    plan: v.string(),
  }),
)

export type CondensedProjectDataSchema = v.InferOutput<typeof CondensedProjectDataSchema>

export const CustomPageSchema = v.object({
  title: v.pipe(v.string(), v.description('Title of the custom page.')),
  body: v.optional(
    v.pipe(v.string(), v.description('Body formatted in Markdown (displayed by default).')),
  ),
  html: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Body formatted in HTML (sanitized, only displayed if `htmlmode` is **true**).',
      ),
    ),
  ),
  htmlmode: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      '**true** if `html` should be displayed, **false** if `body` should be displayed.',
    ),
  ),
  hidden: v.pipe(v.optional(v.boolean(), true), v.description('Visibility of the custom page.')),
})

export type CustomPageSchema = v.InferOutput<typeof CustomPageSchema>

export const DocSchemaPostSchema = v.union([v.any(), v.any()])

export type DocSchemaPostSchema = v.InferOutput<typeof DocSchemaPostSchema>

export const DocSchemaPutSchema = v.partial(
  v.looseObject({
    title: v.pipe(v.string(), v.description('Title of the page.')),
    type: v.pipe(
      v.picklist(['basic', 'error', 'link']),
      v.description(
        'Type of the page. The available types all show up under the /docs/ URL path of your docs project (also known as the "guides" section). Can be "basic" (most common), "error" (page desribing an API error), or "link" (page that redirects to an external link).',
      ),
    ),
    body: v.pipe(
      v.string(),
      v.description(
        'Body content of the page, formatted in [ReadMe-flavored Markdown](https://docs.readme.com/rdmd/docs).',
      ),
    ),
    category: v.pipe(
      v.string(),
      v.description(
        'Category ID of the page, which you can get through [the **Get all categories** endpoint](https://docs.readme.com/main/reference/getcategories).',
      ),
    ),
    hidden: v.pipe(v.boolean(), v.description('Visibility of the page.')),
    order: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The position of the page in your project sidebar.'),
      v.metadata({ examples: [999] }),
    ),
    parentDoc: v.pipe(v.string(), v.description("The parent doc's ID, if the page is a subpage.")),
    error: v.partial(
      v.object({
        code: v.pipe(v.string(), v.description('The error code for docs with the "error" type.')),
      }),
    ),
    categorySlug: v.pipe(
      v.string(),
      v.description(
        'The slug of the category this page is associated with. You can get this through [the **Get all categories** endpoint](https://docs.readme.com/main/reference/getcategories). This field is an alternative to the `category` field.',
      ),
    ),
    parentDocSlug: v.pipe(
      v.string(),
      v.description(
        'If this page is a subpage, this field will be the slug of the parent document. You can get this through https://docs.readme.com/main/reference/docs#getdoc. This field is an alternative to the `parentDoc` field.',
      ),
    ),
  }),
)

export type DocSchemaPutSchema = v.InferOutput<typeof DocSchemaPutSchema>

export const DocSchemaResponseSchema = v.partial(
  v.looseObject({
    title: v.pipe(v.string(), v.description('Title of the page.')),
    type: v.pipe(
      v.picklist(['basic', 'error', 'link']),
      v.description(
        'Type of the page. The available types all show up under the /docs/ URL path of your docs project (also known as the "guides" section). Can be "basic" (most common), "error" (page desribing an API error), or "link" (page that redirects to an external link).',
      ),
    ),
    body: v.pipe(
      v.string(),
      v.description(
        'Body content of the page, formatted in [ReadMe-flavored Markdown](https://docs.readme.com/rdmd/docs).',
      ),
    ),
    category: v.pipe(
      v.string(),
      v.description(
        'Category ID of the page, which you can get through [the **Get all categories** endpoint](https://docs.readme.com/main/reference/getcategories).',
      ),
    ),
    hidden: v.pipe(v.boolean(), v.description('Visibility of the page.')),
    order: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The position of the page in your project sidebar.'),
      v.metadata({ examples: [999] }),
    ),
    parentDoc: v.pipe(v.string(), v.description("The parent doc's ID, if the page is a subpage.")),
    error: v.partial(
      v.object({
        code: v.pipe(v.string(), v.description('The error code for docs with the "error" type.')),
      }),
    ),
  }),
)

export type DocSchemaResponseSchema = v.InferOutput<typeof DocSchemaResponseSchema>

export const VersionSchema = v.object({
  version: v.pipe(v.string(), v.description('Semantic Version')),
  codename: v.optional(v.pipe(v.string(), v.description('Dubbed name of version.'))),
  from: v.pipe(v.string(), v.description('Semantic Version to use as the base fork.')),
  is_stable: v.optional(v.pipe(v.boolean(), v.description('Should this be the **main** version?'))),
  is_beta: v.optional(v.boolean(), true),
  is_hidden: v.optional(
    v.pipe(v.boolean(), v.description('Should this be publically accessible?')),
  ),
  is_deprecated: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Should this be deprecated? Only allowed in PUT operations.'),
    ),
  ),
})

export type VersionSchema = v.InferOutput<typeof VersionSchema>

export const JobOpeningSchema = v.partial(
  v.object({
    slug: v.pipe(
      v.string(),
      v.description('A slugified version of the job opening title.'),
      v.metadata({ examples: ['api-engineer'] }),
    ),
    title: v.pipe(
      v.string(),
      v.description('The job opening position.'),
      v.metadata({ examples: ['API Engineer'] }),
    ),
    description: v.pipe(
      v.string(),
      v.description('The description for this open position. This content is formatted as HTML.'),
    ),
    pullquote: v.pipe(
      v.string(),
      v.description('A short pullquote for the open position.'),
      v.metadata({ examples: ['Deeply knowledgeable of the web, HTTP, and the API space.'] }),
    ),
    location: v.pipe(
      v.string(),
      v.description('Where this position is located at.'),
      v.metadata({ examples: ['Remote'] }),
    ),
    department: v.pipe(
      v.string(),
      v.description("The internal organization you'll be working in."),
      v.metadata({ examples: ['Engineering'] }),
    ),
    url: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('The place where you can apply for the position!'),
    ),
  }),
)

export type JobOpeningSchema = v.InferOutput<typeof JobOpeningSchema>

export const ErrorAPIKEYEMPTYSchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'APIKEY_EMPTY') }),
])

export type ErrorAPIKEYEMPTYSchema = v.InferOutput<typeof ErrorAPIKEYEMPTYSchema>

export const ErrorAPIKEYMISMATCHSchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'APIKEY_MISMATCH') }),
])

export type ErrorAPIKEYMISMATCHSchema = v.InferOutput<typeof ErrorAPIKEYMISMATCHSchema>

export const ErrorAPIKEYNOTFOUNDSchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'APIKEY_NOTFOUND') }),
])

export type ErrorAPIKEYNOTFOUNDSchema = v.InferOutput<typeof ErrorAPIKEYNOTFOUNDSchema>

export const ErrorAPPLYINVALIDEMAILSchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'APPLY_INVALID_EMAIL') }),
])

export type ErrorAPPLYINVALIDEMAILSchema = v.InferOutput<typeof ErrorAPPLYINVALIDEMAILSchema>

export const ErrorAPPLYINVALIDJOBSchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'APPLY_INVALID_JOB') }),
])

export type ErrorAPPLYINVALIDJOBSchema = v.InferOutput<typeof ErrorAPPLYINVALIDJOBSchema>

export const ErrorAPPLYINVALIDNAMESchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'APPLY_INVALID_NAME') }),
])

export type ErrorAPPLYINVALIDNAMESchema = v.InferOutput<typeof ErrorAPPLYINVALIDNAMESchema>

export const ErrorCATEGORYINVALIDSchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'CATEGORY_INVALID') }),
])

export type ErrorCATEGORYINVALIDSchema = v.InferOutput<typeof ErrorCATEGORYINVALIDSchema>

export const ErrorCATEGORYNOTFOUNDSchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'CATEGORY_NOTFOUND') }),
])

export type ErrorCATEGORYNOTFOUNDSchema = v.InferOutput<typeof ErrorCATEGORYNOTFOUNDSchema>

export const ErrorCHANGELOGINVALIDSchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'CHANGELOG_INVALID') }),
])

export type ErrorCHANGELOGINVALIDSchema = v.InferOutput<typeof ErrorCHANGELOGINVALIDSchema>

export const ErrorCHANGELOGNOTFOUNDSchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'CHANGELOG_NOTFOUND') }),
])

export type ErrorCHANGELOGNOTFOUNDSchema = v.InferOutput<typeof ErrorCHANGELOGNOTFOUNDSchema>

export const ErrorCUSTOMPAGEINVALIDSchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'CUSTOMPAGE_INVALID') }),
])

export type ErrorCUSTOMPAGEINVALIDSchema = v.InferOutput<typeof ErrorCUSTOMPAGEINVALIDSchema>

export const ErrorCUSTOMPAGENOTFOUNDSchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'CUSTOMPAGE_NOTFOUND') }),
])

export type ErrorCUSTOMPAGENOTFOUNDSchema = v.InferOutput<typeof ErrorCUSTOMPAGENOTFOUNDSchema>

export const ErrorDOCINVALIDSchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'DOC_INVALID') }),
])

export type ErrorDOCINVALIDSchema = v.InferOutput<typeof ErrorDOCINVALIDSchema>

export const ErrorDOCNOTFOUNDSchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'DOC_NOTFOUND') }),
])

export type ErrorDOCNOTFOUNDSchema = v.InferOutput<typeof ErrorDOCNOTFOUNDSchema>

export const ErrorENDPOINTNOTFOUNDSchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'ENDPOINT_NOTFOUND') }),
])

export type ErrorENDPOINTNOTFOUNDSchema = v.InferOutput<typeof ErrorENDPOINTNOTFOUNDSchema>

export const ErrorINTERNALERRORSchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'INTERNAL_ERROR') }),
])

export type ErrorINTERNALERRORSchema = v.InferOutput<typeof ErrorINTERNALERRORSchema>

export const ErrorPROJECTNEEDSSTAGINGSchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'PROJECT_NEEDSSTAGING') }),
])

export type ErrorPROJECTNEEDSSTAGINGSchema = v.InferOutput<typeof ErrorPROJECTNEEDSSTAGINGSchema>

export const ErrorPROJECTNOTFOUNDSchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'PROJECT_NOTFOUND') }),
])

export type ErrorPROJECTNOTFOUNDSchema = v.InferOutput<typeof ErrorPROJECTNOTFOUNDSchema>

export const ErrorRATELIMITEDSchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'RATE_LIMITED') }),
])

export type ErrorRATELIMITEDSchema = v.InferOutput<typeof ErrorRATELIMITEDSchema>

export const ErrorREGISTRYINVALIDSchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'REGISTRY_INVALID') }),
])

export type ErrorREGISTRYINVALIDSchema = v.InferOutput<typeof ErrorREGISTRYINVALIDSchema>

export const ErrorREGISTRYNOTFOUNDSchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'REGISTRY_NOTFOUND') }),
])

export type ErrorREGISTRYNOTFOUNDSchema = v.InferOutput<typeof ErrorREGISTRYNOTFOUNDSchema>

export const ErrorSPECFILEEMPTYSchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'SPEC_FILE_EMPTY') }),
])

export type ErrorSPECFILEEMPTYSchema = v.InferOutput<typeof ErrorSPECFILEEMPTYSchema>

export const ErrorSPECIDDUPLICATESchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'SPEC_ID_DUPLICATE') }),
])

export type ErrorSPECIDDUPLICATESchema = v.InferOutput<typeof ErrorSPECIDDUPLICATESchema>

export const ErrorSPECIDINVALIDSchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'SPEC_ID_INVALID') }),
])

export type ErrorSPECIDINVALIDSchema = v.InferOutput<typeof ErrorSPECIDINVALIDSchema>

export const ErrorSPECINVALIDSchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'SPEC_INVALID') }),
])

export type ErrorSPECINVALIDSchema = v.InferOutput<typeof ErrorSPECINVALIDSchema>

export const ErrorSPECINVALIDSCHEMASchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'SPEC_INVALID_SCHEMA') }),
])

export type ErrorSPECINVALIDSCHEMASchema = v.InferOutput<typeof ErrorSPECINVALIDSCHEMASchema>

export const ErrorSPECNOTFOUNDSchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'SPEC_NOTFOUND') }),
])

export type ErrorSPECNOTFOUNDSchema = v.InferOutput<typeof ErrorSPECNOTFOUNDSchema>

export const ErrorSPECTIMEOUTSchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'SPEC_TIMEOUT') }),
])

export type ErrorSPECTIMEOUTSchema = v.InferOutput<typeof ErrorSPECTIMEOUTSchema>

export const ErrorSPECVERSIONNOTFOUNDSchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'SPEC_VERSION_NOTFOUND') }),
])

export type ErrorSPECVERSIONNOTFOUNDSchema = v.InferOutput<typeof ErrorSPECVERSIONNOTFOUNDSchema>

export const ErrorUNEXPECTEDERRORSchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'UNEXPECTED_ERROR') }),
])

export type ErrorUNEXPECTEDERRORSchema = v.InferOutput<typeof ErrorUNEXPECTEDERRORSchema>

export const ErrorVERSIONCANTDEMOTESTABLESchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'VERSION_CANT_DEMOTE_STABLE') }),
])

export type ErrorVERSIONCANTDEMOTESTABLESchema = v.InferOutput<
  typeof ErrorVERSIONCANTDEMOTESTABLESchema
>

export const ErrorVERSIONCANTREMOVESTABLESchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'VERSION_CANT_REMOVE_STABLE') }),
])

export type ErrorVERSIONCANTREMOVESTABLESchema = v.InferOutput<
  typeof ErrorVERSIONCANTREMOVESTABLESchema
>

export const ErrorVERSIONDUPLICATESchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'VERSION_DUPLICATE') }),
])

export type ErrorVERSIONDUPLICATESchema = v.InferOutput<typeof ErrorVERSIONDUPLICATESchema>

export const ErrorVERSIONEMPTYSchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'VERSION_EMPTY') }),
])

export type ErrorVERSIONEMPTYSchema = v.InferOutput<typeof ErrorVERSIONEMPTYSchema>

export const ErrorVERSIONFORKEMPTYSchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'VERSION_FORK_EMPTY') }),
])

export type ErrorVERSIONFORKEMPTYSchema = v.InferOutput<typeof ErrorVERSIONFORKEMPTYSchema>

export const ErrorVERSIONFORKNOTFOUNDSchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'VERSION_FORK_NOTFOUND') }),
])

export type ErrorVERSIONFORKNOTFOUNDSchema = v.InferOutput<typeof ErrorVERSIONFORKNOTFOUNDSchema>

export const ErrorVERSIONINVALIDSchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'VERSION_INVALID') }),
])

export type ErrorVERSIONINVALIDSchema = v.InferOutput<typeof ErrorVERSIONINVALIDSchema>

export const ErrorVERSIONNOTFOUNDSchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'VERSION_NOTFOUND') }),
])

export type ErrorVERSIONNOTFOUNDSchema = v.InferOutput<typeof ErrorVERSIONNOTFOUNDSchema>
