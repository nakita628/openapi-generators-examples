import { type } from 'arktype'

export const BaseErrorSchema = type({
  'error?': type('string').describe('An error code unique to the error received.'),
  'message?': type('string').describe('The reason why the error occured.'),
  'suggestion?': type('string').describe('A helpful suggestion for how to alleviate the error.'),
  'docs?': type('string.url').describe(
    'A [ReadMe Metrics](https://readme.com/metrics/) log URL where you can see more information the request that you made. If we have metrics URLs unavailable for your request, this URL will be a URL to our API Reference.',
  ),
  'help?': type('string').describe(
    'Information on where you can receive additional assistance from our wonderful support team.',
  ),
  'poem?': type('string[]').describe('A short poem we wrote you about your error.'),
})

export type BaseErrorSchema = typeof BaseErrorSchema.infer

export const ApplySchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Your full name'),
  email: type('string.email').describe('A valid email we can reach you at.'),
  job: type(
    "'Front End Engineer' | 'Full Stack Engineer' | 'Head of Product' | 'Head of Solutions Engineering' | 'Product Designer'",
  ).describe("The job you're looking to apply for (https://readme.com/careers)."),
  'pronouns?': type('string').describe('Learn more at https://lgbtlifecenter.org/pronouns/'),
  'linkedin?': type('string.url').describe('What have you been up to the past few years?'),
  'github?': type('string.url').describe(
    'Or Bitbucket, Gitlab or anywhere else your code is hosted!',
  ),
  'coverLetter?': type('string').describe('What should we know about you?'),
  'dontReallyApply?': type('boolean').describe(
    'Want to play with the API but not actually apply? Set this to true.',
  ),
})

export type ApplySchema = typeof ApplySchema.infer

export const CategorySchema = type({
  'title?': type('string').describe(
    'A short title for the category. This is what will show in the sidebar.',
  ),
  'type?': type("'reference' | 'guide'").describe(
    'A category can be part of your reference or guide documentation, which is determined by this field.',
  ),
})

export type CategorySchema = typeof CategorySchema.infer

export const ChangelogSchema = type({
  title: type('string').describe('Title of the changelog.'),
  'type?': "'' | 'added' | 'fixed' | 'improved' | 'deprecated' | 'removed'",
  body: type('string').describe('Body content of the changelog.'),
  'hidden?': type('boolean').describe('Visibility of the changelog.'),
})

export type ChangelogSchema = typeof ChangelogSchema.infer

export const CondensedProjectDataSchema = type({
  'name?': 'string',
  'subdomain?': 'string',
  'jwtSecret?': 'string',
  'baseUrl?': type('string.url').describe(
    'The base URL for the project. If the project is not running under a custom domain, it will be `https://projectSubdomain.readme.io`, otherwise it can either be or `https://example.com` or, in the case of an enterprise child project `https://example.com/projectSubdomain`.',
  ),
  'plan?': 'string',
})

export type CondensedProjectDataSchema = typeof CondensedProjectDataSchema.infer

export const CustomPageSchema = type({
  title: type('string').describe('Title of the custom page.'),
  'body?': type('string').describe('Body formatted in Markdown (displayed by default).'),
  'html?': type('string').describe(
    'Body formatted in HTML (sanitized, only displayed if `htmlmode` is **true**).',
  ),
  'htmlmode?': type('boolean').describe(
    '**true** if `html` should be displayed, **false** if `body` should be displayed.',
  ),
  'hidden?': type('boolean').describe('Visibility of the custom page.'),
})

export type CustomPageSchema = typeof CustomPageSchema.infer

export const DocSchemaPostSchema = type('unknown | unknown')

export type DocSchemaPostSchema = typeof DocSchemaPostSchema.infer

export const DocSchemaPutSchema = type({
  'title?': type('string').describe('Title of the page.'),
  'type?': type("'basic' | 'error' | 'link'").describe(
    'Type of the page. The available types all show up under the /docs/ URL path of your docs project (also known as the "guides" section). Can be "basic" (most common), "error" (page desribing an API error), or "link" (page that redirects to an external link).',
  ),
  'body?': type('string').describe(
    'Body content of the page, formatted in [ReadMe-flavored Markdown](https://docs.readme.com/rdmd/docs).',
  ),
  'category?': type('string').describe(
    'Category ID of the page, which you can get through [the **Get all categories** endpoint](https://docs.readme.com/main/reference/getcategories).',
  ),
  'hidden?': type('boolean').describe('Visibility of the page.'),
  'order?': type('number.integer').describe('The position of the page in your project sidebar.'),
  'parentDoc?': type('string').describe("The parent doc's ID, if the page is a subpage."),
  'error?': type({
    'code?': type('string').describe('The error code for docs with the "error" type.'),
  }),
  'categorySlug?': type('string').describe(
    'The slug of the category this page is associated with. You can get this through [the **Get all categories** endpoint](https://docs.readme.com/main/reference/getcategories). This field is an alternative to the `category` field.',
  ),
  'parentDocSlug?': type('string').describe(
    'If this page is a subpage, this field will be the slug of the parent document. You can get this through https://docs.readme.com/main/reference/docs#getdoc. This field is an alternative to the `parentDoc` field.',
  ),
  '+': 'delete',
})

export type DocSchemaPutSchema = typeof DocSchemaPutSchema.infer

export const DocSchemaResponseSchema = type({
  'title?': type('string').describe('Title of the page.'),
  'type?': type("'basic' | 'error' | 'link'").describe(
    'Type of the page. The available types all show up under the /docs/ URL path of your docs project (also known as the "guides" section). Can be "basic" (most common), "error" (page desribing an API error), or "link" (page that redirects to an external link).',
  ),
  'body?': type('string').describe(
    'Body content of the page, formatted in [ReadMe-flavored Markdown](https://docs.readme.com/rdmd/docs).',
  ),
  'category?': type('string').describe(
    'Category ID of the page, which you can get through [the **Get all categories** endpoint](https://docs.readme.com/main/reference/getcategories).',
  ),
  'hidden?': type('boolean').describe('Visibility of the page.'),
  'order?': type('number.integer').describe('The position of the page in your project sidebar.'),
  'parentDoc?': type('string').describe("The parent doc's ID, if the page is a subpage."),
  'error?': type({
    'code?': type('string').describe('The error code for docs with the "error" type.'),
  }),
  '+': 'delete',
})

export type DocSchemaResponseSchema = typeof DocSchemaResponseSchema.infer

export const VersionSchema = type({
  version: type('string').describe('Semantic Version'),
  'codename?': type('string').describe('Dubbed name of version.'),
  from: type('string').describe('Semantic Version to use as the base fork.'),
  'is_stable?': type('boolean').describe('Should this be the **main** version?'),
  'is_beta?': 'boolean',
  'is_hidden?': type('boolean').describe('Should this be publically accessible?'),
  'is_deprecated?': type('boolean').describe(
    'Should this be deprecated? Only allowed in PUT operations.',
  ),
})

export type VersionSchema = typeof VersionSchema.infer

export const JobOpeningSchema = type({
  'slug?': type('string').describe('A slugified version of the job opening title.'),
  'title?': type('string').describe('The job opening position.'),
  'description?': type('string').describe(
    'The description for this open position. This content is formatted as HTML.',
  ),
  'pullquote?': type('string').describe('A short pullquote for the open position.'),
  'location?': type('string').describe('Where this position is located at.'),
  'department?': type('string').describe("The internal organization you'll be working in."),
  'url?': type('string.url').describe('The place where you can apply for the position!'),
})

export type JobOpeningSchema = typeof JobOpeningSchema.infer

export const ErrorAPIKEYEMPTYSchema = type(BaseErrorSchema).and(type({ 'error?': 'string' }))

export type ErrorAPIKEYEMPTYSchema = typeof ErrorAPIKEYEMPTYSchema.infer

export const ErrorAPIKEYMISMATCHSchema = type(BaseErrorSchema).and(type({ 'error?': 'string' }))

export type ErrorAPIKEYMISMATCHSchema = typeof ErrorAPIKEYMISMATCHSchema.infer

export const ErrorAPIKEYNOTFOUNDSchema = type(BaseErrorSchema).and(type({ 'error?': 'string' }))

export type ErrorAPIKEYNOTFOUNDSchema = typeof ErrorAPIKEYNOTFOUNDSchema.infer

export const ErrorAPPLYINVALIDEMAILSchema = type(BaseErrorSchema).and(type({ 'error?': 'string' }))

export type ErrorAPPLYINVALIDEMAILSchema = typeof ErrorAPPLYINVALIDEMAILSchema.infer

export const ErrorAPPLYINVALIDJOBSchema = type(BaseErrorSchema).and(type({ 'error?': 'string' }))

export type ErrorAPPLYINVALIDJOBSchema = typeof ErrorAPPLYINVALIDJOBSchema.infer

export const ErrorAPPLYINVALIDNAMESchema = type(BaseErrorSchema).and(type({ 'error?': 'string' }))

export type ErrorAPPLYINVALIDNAMESchema = typeof ErrorAPPLYINVALIDNAMESchema.infer

export const ErrorCATEGORYINVALIDSchema = type(BaseErrorSchema).and(type({ 'error?': 'string' }))

export type ErrorCATEGORYINVALIDSchema = typeof ErrorCATEGORYINVALIDSchema.infer

export const ErrorCATEGORYNOTFOUNDSchema = type(BaseErrorSchema).and(type({ 'error?': 'string' }))

export type ErrorCATEGORYNOTFOUNDSchema = typeof ErrorCATEGORYNOTFOUNDSchema.infer

export const ErrorCHANGELOGINVALIDSchema = type(BaseErrorSchema).and(type({ 'error?': 'string' }))

export type ErrorCHANGELOGINVALIDSchema = typeof ErrorCHANGELOGINVALIDSchema.infer

export const ErrorCHANGELOGNOTFOUNDSchema = type(BaseErrorSchema).and(type({ 'error?': 'string' }))

export type ErrorCHANGELOGNOTFOUNDSchema = typeof ErrorCHANGELOGNOTFOUNDSchema.infer

export const ErrorCUSTOMPAGEINVALIDSchema = type(BaseErrorSchema).and(type({ 'error?': 'string' }))

export type ErrorCUSTOMPAGEINVALIDSchema = typeof ErrorCUSTOMPAGEINVALIDSchema.infer

export const ErrorCUSTOMPAGENOTFOUNDSchema = type(BaseErrorSchema).and(type({ 'error?': 'string' }))

export type ErrorCUSTOMPAGENOTFOUNDSchema = typeof ErrorCUSTOMPAGENOTFOUNDSchema.infer

export const ErrorDOCINVALIDSchema = type(BaseErrorSchema).and(type({ 'error?': 'string' }))

export type ErrorDOCINVALIDSchema = typeof ErrorDOCINVALIDSchema.infer

export const ErrorDOCNOTFOUNDSchema = type(BaseErrorSchema).and(type({ 'error?': 'string' }))

export type ErrorDOCNOTFOUNDSchema = typeof ErrorDOCNOTFOUNDSchema.infer

export const ErrorENDPOINTNOTFOUNDSchema = type(BaseErrorSchema).and(type({ 'error?': 'string' }))

export type ErrorENDPOINTNOTFOUNDSchema = typeof ErrorENDPOINTNOTFOUNDSchema.infer

export const ErrorINTERNALERRORSchema = type(BaseErrorSchema).and(type({ 'error?': 'string' }))

export type ErrorINTERNALERRORSchema = typeof ErrorINTERNALERRORSchema.infer

export const ErrorPROJECTNEEDSSTAGINGSchema = type(BaseErrorSchema).and(
  type({ 'error?': 'string' }),
)

export type ErrorPROJECTNEEDSSTAGINGSchema = typeof ErrorPROJECTNEEDSSTAGINGSchema.infer

export const ErrorPROJECTNOTFOUNDSchema = type(BaseErrorSchema).and(type({ 'error?': 'string' }))

export type ErrorPROJECTNOTFOUNDSchema = typeof ErrorPROJECTNOTFOUNDSchema.infer

export const ErrorRATELIMITEDSchema = type(BaseErrorSchema).and(type({ 'error?': 'string' }))

export type ErrorRATELIMITEDSchema = typeof ErrorRATELIMITEDSchema.infer

export const ErrorREGISTRYINVALIDSchema = type(BaseErrorSchema).and(type({ 'error?': 'string' }))

export type ErrorREGISTRYINVALIDSchema = typeof ErrorREGISTRYINVALIDSchema.infer

export const ErrorREGISTRYNOTFOUNDSchema = type(BaseErrorSchema).and(type({ 'error?': 'string' }))

export type ErrorREGISTRYNOTFOUNDSchema = typeof ErrorREGISTRYNOTFOUNDSchema.infer

export const ErrorSPECFILEEMPTYSchema = type(BaseErrorSchema).and(type({ 'error?': 'string' }))

export type ErrorSPECFILEEMPTYSchema = typeof ErrorSPECFILEEMPTYSchema.infer

export const ErrorSPECIDDUPLICATESchema = type(BaseErrorSchema).and(type({ 'error?': 'string' }))

export type ErrorSPECIDDUPLICATESchema = typeof ErrorSPECIDDUPLICATESchema.infer

export const ErrorSPECIDINVALIDSchema = type(BaseErrorSchema).and(type({ 'error?': 'string' }))

export type ErrorSPECIDINVALIDSchema = typeof ErrorSPECIDINVALIDSchema.infer

export const ErrorSPECINVALIDSchema = type(BaseErrorSchema).and(type({ 'error?': 'string' }))

export type ErrorSPECINVALIDSchema = typeof ErrorSPECINVALIDSchema.infer

export const ErrorSPECINVALIDSCHEMASchema = type(BaseErrorSchema).and(type({ 'error?': 'string' }))

export type ErrorSPECINVALIDSCHEMASchema = typeof ErrorSPECINVALIDSCHEMASchema.infer

export const ErrorSPECNOTFOUNDSchema = type(BaseErrorSchema).and(type({ 'error?': 'string' }))

export type ErrorSPECNOTFOUNDSchema = typeof ErrorSPECNOTFOUNDSchema.infer

export const ErrorSPECTIMEOUTSchema = type(BaseErrorSchema).and(type({ 'error?': 'string' }))

export type ErrorSPECTIMEOUTSchema = typeof ErrorSPECTIMEOUTSchema.infer

export const ErrorSPECVERSIONNOTFOUNDSchema = type(BaseErrorSchema).and(
  type({ 'error?': 'string' }),
)

export type ErrorSPECVERSIONNOTFOUNDSchema = typeof ErrorSPECVERSIONNOTFOUNDSchema.infer

export const ErrorUNEXPECTEDERRORSchema = type(BaseErrorSchema).and(type({ 'error?': 'string' }))

export type ErrorUNEXPECTEDERRORSchema = typeof ErrorUNEXPECTEDERRORSchema.infer

export const ErrorVERSIONCANTDEMOTESTABLESchema = type(BaseErrorSchema).and(
  type({ 'error?': 'string' }),
)

export type ErrorVERSIONCANTDEMOTESTABLESchema = typeof ErrorVERSIONCANTDEMOTESTABLESchema.infer

export const ErrorVERSIONCANTREMOVESTABLESchema = type(BaseErrorSchema).and(
  type({ 'error?': 'string' }),
)

export type ErrorVERSIONCANTREMOVESTABLESchema = typeof ErrorVERSIONCANTREMOVESTABLESchema.infer

export const ErrorVERSIONDUPLICATESchema = type(BaseErrorSchema).and(type({ 'error?': 'string' }))

export type ErrorVERSIONDUPLICATESchema = typeof ErrorVERSIONDUPLICATESchema.infer

export const ErrorVERSIONEMPTYSchema = type(BaseErrorSchema).and(type({ 'error?': 'string' }))

export type ErrorVERSIONEMPTYSchema = typeof ErrorVERSIONEMPTYSchema.infer

export const ErrorVERSIONFORKEMPTYSchema = type(BaseErrorSchema).and(type({ 'error?': 'string' }))

export type ErrorVERSIONFORKEMPTYSchema = typeof ErrorVERSIONFORKEMPTYSchema.infer

export const ErrorVERSIONFORKNOTFOUNDSchema = type(BaseErrorSchema).and(
  type({ 'error?': 'string' }),
)

export type ErrorVERSIONFORKNOTFOUNDSchema = typeof ErrorVERSIONFORKNOTFOUNDSchema.infer

export const ErrorVERSIONINVALIDSchema = type(BaseErrorSchema).and(type({ 'error?': 'string' }))

export type ErrorVERSIONINVALIDSchema = typeof ErrorVERSIONINVALIDSchema.infer

export const ErrorVERSIONNOTFOUNDSchema = type(BaseErrorSchema).and(type({ 'error?': 'string' }))

export type ErrorVERSIONNOTFOUNDSchema = typeof ErrorVERSIONNOTFOUNDSchema.infer
