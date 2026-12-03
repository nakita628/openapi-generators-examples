import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AliasModelSchema,
  ClickModelPgSchema,
  ClicksFilterModelSchema,
  CreateAliasResponseModelSchema,
  DestinationModelSchema,
  GetAliasesModelSchema,
  GetClicksModelSchema,
  MetaTagModelSchema,
  SnippetModelSchema,
} from './components'

export const contract = {
  getAliases: oc
    .route({
      method: 'GET',
      path: '/aliases',
      tags: ['Alias'],
      summary: 'Get alias',
      description:
        'Get detailed information for a single alias by providing its alias and domain name',
      successDescription: 'Alias model or **null**',
    })
    .input(
      z.object({
        domainName: z.string().default('short.fyi').exactOptional(),
        aliasName: z.string(),
      }),
    )
    .output(AliasModelSchema),
  postAliases: oc
    .route({
      method: 'POST',
      path: '/aliases',
      tags: ['Alias'],
      summary: 'Create alias',
      description:
        'This POST method creates a new alias under a specified domain. If no domain is specified in the request the alias will be attached to the default domain Short.fyi \n\n **NOTE:** You can override the domain level Meta Tags and Tracking Snippets by specifying them for each URL. Any variables you add to a specific URL will always override domain level settings.',
      successDescription: 'Response contains aliasName, domainName and full generated short link',
    })
    .input(
      z.object({
        domainName: z.string().default('short.fyi').exactOptional(),
        aliasName: z.string().default('@rnd').exactOptional(),
        destinations: z.array(DestinationModelSchema).exactOptional(),
        metatags: z.array(MetaTagModelSchema).exactOptional(),
        snippets: z.array(SnippetModelSchema).exactOptional(),
      }),
    )
    .output(CreateAliasResponseModelSchema),
  putAliases: oc
    .route({
      method: 'PUT',
      path: '/aliases',
      tags: ['Alias'],
      summary: 'Update alias',
      description:
        "Update a single short URL by providing its alias and domain as a parameter, and the data you wish to update in the body of the request. If no domain is provided you will receive the alias found attached to the Short.fyi domain (if it exists and is linked to your account!)\n\n ### NOTE: \n\n ( * )If you add a metatag or a snippet with a same name to an alias and the domain it's related to, the value will be taken from the alias and not the domain \n\n ( ** ) When you update any array property (like destinations) the block is updated **completely** so you have to specify the old records to avoid deleting them\n\n ( *** ) The method updates only the specified properties so if there was no change in one of them you don't have to send it.",
      successDescription: 'Empty response',
    })
    .input(
      z.object({
        domainName: z.string().default('short.fyi').exactOptional(),
        aliasName: z.string(),
        destinations: z.array(DestinationModelSchema).exactOptional(),
        metatags: z.array(MetaTagModelSchema).exactOptional(),
        snippets: z.array(SnippetModelSchema).exactOptional(),
      }),
    ),
  deleteAliases: oc
    .route({
      method: 'DELETE',
      path: '/aliases',
      tags: ['Alias'],
      summary: 'Delete alias',
      description:
        'Deletes a single alias by providing alias and domain. If no domain is provided the API will search for the matching alias within the Short.fyi domain',
      successDescription: 'Empty response',
    })
    .input(
      z.object({
        domainName: z.string().default('short.fyi').exactOptional(),
        aliasName: z.string(),
      }),
    ),
  getAliasesAll: oc
    .route({
      method: 'GET',
      path: '/aliases/all',
      tags: ['Alias'],
      summary: 'Get aliases by domain',
      description:
        'Obtain a list of all alias names associated with your account and given domain. Result array is in descending order by creation date. \n\n If no domain is specified you will receive a list of all the alias names you have created using the Short.fyi domain. \n\n If there are more results than the limit for the request the response will return you a value in lastId property you can specify it in the continueFrom query parameter to get the next batch of records.',
      successDescription: 'returns Array of aliases with lastId',
    })
    .input(
      z.object({
        domainName: z.string().default('short.fyi').exactOptional(),
        continueFrom: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(1000)
          .exactOptional(),
      }),
    )
    .output(GetAliasesModelSchema),
  getClicks: oc
    .route({
      method: 'GET',
      path: '/clicks',
      tags: ['Click'],
      summary: 'Get clicks',
      description:
        'Retrieve the raw click data for your account. Clicks are retrieved by creation date in descending order. \n\n If there are more results than the limit for the request the response will return you a value in lastId property you can specify it in the continueFrom query parameter to get the next batch of records.',
      successDescription: 'returns Array of Click models, also returns lastId',
    })
    .input(
      z.object({
        continueFrom: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(1000)
          .exactOptional(),
      }),
    )
    .output(GetClicksModelSchema),
  postClicksPg: oc
    .route({
      method: 'POST',
      path: '/clicks/pg',
      tags: ['Statistics'],
      summary: 'Get clicks statistics',
      description:
        'Retrieve the raw click statistics for your account. Clicks are retrieved by creation date in descending order.',
      successDescription: 'returns Array of Click models, also returns lastId',
    })
    .input(ClicksFilterModelSchema)
    .output(ClickModelPgSchema),
}
