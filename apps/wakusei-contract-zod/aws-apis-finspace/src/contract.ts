import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AttributeMapSchema,
  CreateEnvironmentResponseSchema,
  DataBundleArnSchema,
  DeleteEnvironmentResponseSchema,
  EmailIdSchema,
  FederationProviderNameSchema,
  GetEnvironmentResponseSchema,
  ListEnvironmentsResponseSchema,
  ListTagsForResourceResponseSchema,
  NameStringSchema,
  SamlMetadataDocumentSchema,
  TagKeySchema,
  TagResourceResponseSchema,
  TagValueSchema,
  UntagResourceResponseSchema,
  UpdateEnvironmentResponseSchema,
  UrlSchema,
  UrnSchema,
} from './components'

export const contract = {
  getEnvironment: oc
    .route({
      method: 'GET',
      path: '/environment',
      description: 'A list of all of your FinSpace environments.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        nextToken: z.string().regex(/.*/).min(1).max(1000).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .exactOptional(),
      }),
    )
    .output(ListEnvironmentsResponseSchema),
  postEnvironment: oc
    .route({
      method: 'POST',
      path: '/environment',
      description: 'Create a new FinSpace environment.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        name: z
          .string()
          .regex(/^[a-zA-Z0-9]+[a-zA-Z0-9-]*[a-zA-Z0-9]$/)
          .min(1)
          .max(255)
          .meta({ description: 'The name of the FinSpace environment to be created.' }),
        description: z
          .string()
          .regex(/^[a-zA-Z0-9. ]{1,1000}$/)
          .min(1)
          .max(1000)
          .meta({ description: 'The description of the FinSpace environment to be created.' })
          .exactOptional(),
        kmsKeyId: z
          .string()
          .regex(/^[a-zA-Z-0-9-:\/]*$/)
          .min(1)
          .max(1000)
          .meta({ description: 'The KMS key id to encrypt your data in the FinSpace environment.' })
          .exactOptional(),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: 'Add tags to your FinSpace environment.' })
          .exactOptional(),
        federationMode: z
          .enum(['FEDERATED', 'LOCAL'])
          .meta({
            description:
              '<p>Authentication mode for the environment.</p> <ul> <li> <p> <code>FEDERATED</code> - Users access FinSpace through Single Sign On (SSO) via your Identity provider.</p> </li> <li> <p> <code>LOCAL</code> - Users access FinSpace via email and password managed within the FinSpace environment.</p> </li> </ul>',
          })
          .exactOptional(),
        federationParameters: z
          .object({
            samlMetadataDocument: z
              .intersection(
                SamlMetadataDocumentSchema,
                z
                  .any()
                  .meta({
                    description: 'SAML 2.0 Metadata document from identity provider (IdP).',
                  }),
              )
              .exactOptional(),
            samlMetadataURL: z
              .intersection(
                UrlSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Provide the metadata URL from your SAML 2.0 compliant identity provider (IdP).',
                  }),
              )
              .exactOptional(),
            applicationCallBackURL: z
              .intersection(
                UrlSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The redirect or sign-in URL that should be entered into the SAML 2.0 compliant identity provider configuration (IdP).',
                  }),
              )
              .exactOptional(),
            federationURN: z
              .intersection(
                UrnSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Uniform Resource Name (URN). Also referred as Service Provider URN or Audience URI or Service Provider Entity ID.',
                  }),
              )
              .exactOptional(),
            federationProviderName: z
              .intersection(
                FederationProviderNameSchema,
                z.any().meta({ description: 'Name of the identity provider (IdP).' }),
              )
              .exactOptional(),
            attributeMap: z
              .intersection(
                AttributeMapSchema,
                z
                  .any()
                  .meta({
                    description:
                      'SAML attribute name and value. The name must always be <code>Email</code> and the value should be set to the attribute definition in which user email is set. For example, name would be <code>Email</code> and value <code>http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress</code>. Please check your SAML 2.0 compliant identity provider (IdP) documentation for details.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Configuration information when authentication mode is FEDERATED.' })
          .exactOptional(),
        superuserParameters: z
          .object({
            emailAddress: z
              .intersection(
                EmailIdSchema,
                z.any().meta({ description: 'The email address of the superuser.' }),
              )
              .exactOptional(),
            firstName: z
              .intersection(
                NameStringSchema,
                z.any().meta({ description: 'The first name of the superuser.' }),
              )
              .exactOptional(),
            lastName: z
              .intersection(
                NameStringSchema,
                z.any().meta({ description: 'The last name of the superuser.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Configuration information for the superuser.' })
          .exactOptional(),
        dataBundles: z
          .array(DataBundleArnSchema)
          .meta({
            description:
              '<p>The list of Amazon Resource Names (ARN) of the data bundles to install. Currently supported data bundle ARNs:</p> <ul> <li> <p> <code>arn:aws:finspace:${Region}::data-bundle/capital-markets-sample</code> - Contains sample Capital Markets datasets, categories and controlled vocabularies.</p> </li> <li> <p> <code>arn:aws:finspace:${Region}::data-bundle/taq</code> (default) - Contains trades and quotes data in addition to sample Capital Markets data.</p> </li> </ul>',
          })
          .exactOptional(),
      }),
    )
    .output(CreateEnvironmentResponseSchema),
  getEnvironmentEnvironmentId: oc
    .route({
      method: 'GET',
      path: '/environment/{environmentId}',
      description: 'Returns the FinSpace environment object.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        environmentId: z
          .string()
          .regex(/^[a-zA-Z0-9]{1,26}$/)
          .min(1)
          .max(26),
      }),
    )
    .output(GetEnvironmentResponseSchema),
  putEnvironmentEnvironmentId: oc
    .route({
      method: 'PUT',
      path: '/environment/{environmentId}',
      description: 'Update your FinSpace environment.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        environmentId: z
          .string()
          .regex(/^[a-zA-Z0-9]{1,26}$/)
          .min(1)
          .max(26),
        name: z
          .string()
          .regex(/^[a-zA-Z0-9]+[a-zA-Z0-9-]*[a-zA-Z0-9]$/)
          .min(1)
          .max(255)
          .meta({ description: 'The name of the environment.' })
          .exactOptional(),
        description: z
          .string()
          .regex(/^[a-zA-Z0-9. ]{1,1000}$/)
          .min(1)
          .max(1000)
          .meta({ description: 'The description of the environment.' })
          .exactOptional(),
        federationMode: z
          .enum(['FEDERATED', 'LOCAL'])
          .meta({
            description:
              '<p>Authentication mode for the environment.</p> <ul> <li> <p> <code>FEDERATED</code> - Users access FinSpace through Single Sign On (SSO) via your Identity provider.</p> </li> <li> <p> <code>LOCAL</code> - Users access FinSpace via email and password managed within the FinSpace environment.</p> </li> </ul>',
          })
          .exactOptional(),
        federationParameters: z
          .object({
            samlMetadataDocument: z
              .intersection(
                SamlMetadataDocumentSchema,
                z
                  .any()
                  .meta({
                    description: 'SAML 2.0 Metadata document from identity provider (IdP).',
                  }),
              )
              .exactOptional(),
            samlMetadataURL: z
              .intersection(
                UrlSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Provide the metadata URL from your SAML 2.0 compliant identity provider (IdP).',
                  }),
              )
              .exactOptional(),
            applicationCallBackURL: z
              .intersection(
                UrlSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The redirect or sign-in URL that should be entered into the SAML 2.0 compliant identity provider configuration (IdP).',
                  }),
              )
              .exactOptional(),
            federationURN: z
              .intersection(
                UrnSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Uniform Resource Name (URN). Also referred as Service Provider URN or Audience URI or Service Provider Entity ID.',
                  }),
              )
              .exactOptional(),
            federationProviderName: z
              .intersection(
                FederationProviderNameSchema,
                z.any().meta({ description: 'Name of the identity provider (IdP).' }),
              )
              .exactOptional(),
            attributeMap: z
              .intersection(
                AttributeMapSchema,
                z
                  .any()
                  .meta({
                    description:
                      'SAML attribute name and value. The name must always be <code>Email</code> and the value should be set to the attribute definition in which user email is set. For example, name would be <code>Email</code> and value <code>http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress</code>. Please check your SAML 2.0 compliant identity provider (IdP) documentation for details.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Configuration information when authentication mode is FEDERATED.' })
          .exactOptional(),
      }),
    )
    .output(UpdateEnvironmentResponseSchema),
  deleteEnvironmentEnvironmentId: oc
    .route({
      method: 'DELETE',
      path: '/environment/{environmentId}',
      description: 'Delete an FinSpace environment.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        environmentId: z
          .string()
          .regex(/^[a-zA-Z0-9]{1,26}$/)
          .min(1)
          .max(26),
      }),
    )
    .output(DeleteEnvironmentResponseSchema),
  getTagsResourceArn: oc
    .route({
      method: 'GET',
      path: '/tags/{resourceArn}',
      description: 'A list of all tags for a resource.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        resourceArn: z
          .string()
          .regex(/^arn:aws:finspace:[A-Za-z0-9_\/.-]{0,63}:\d+:environment\/[0-9A-Za-z_-]{1,128}$/)
          .min(20)
          .max(2048),
      }),
    )
    .output(ListTagsForResourceResponseSchema),
  postTagsResourceArn: oc
    .route({
      method: 'POST',
      path: '/tags/{resourceArn}',
      description: 'Adds metadata tags to a FinSpace resource.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        resourceArn: z
          .string()
          .regex(/^arn:aws:finspace:[A-Za-z0-9_\/.-]{0,63}:\d+:environment\/[0-9A-Za-z_-]{1,128}$/)
          .min(20)
          .max(2048),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: 'One or more tags to be assigned to the resource.' }),
      }),
    )
    .output(TagResourceResponseSchema),
  deleteTagsResourceArnTagKeys: oc
    .route({
      method: 'DELETE',
      path: '/tags/{resourceArn}#tagKeys',
      description: 'Removes metadata tags from a FinSpace resource.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        resourceArn: z
          .string()
          .regex(/^arn:aws:finspace:[A-Za-z0-9_\/.-]{0,63}:\d+:environment\/[0-9A-Za-z_-]{1,128}$/)
          .min(20)
          .max(2048),
        tagKeys: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(TagKeySchema).min(1).max(50),
        ),
      }),
    )
    .output(UntagResourceResponseSchema),
}
