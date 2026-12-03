import { os } from '@orpc/server'
import * as v from 'valibot'
import { ApiKeyParamSchema, CleanseResponseSchema } from '../components'

export const postCleanseAddresses = os
  .route({
    method: 'POST',
    path: '/cleanse/addresses',
    tags: ['UK'],
    summary: 'Cleanse',
    description:
      'The address cleanse API attempts to return the closest matching address for any given address inputs. We also return a number of Match Level indicators that describe the degree to which the suggested address matches the input address. The more impaired the input address, the harder it is to cleanse.\n\n## Confidence Score\n\nThe confidence score is a number ranging between 0 and 1. Where 1 implies a full match and 0 implies no major elements completely match. Each incorrect, missing or misspelled element will subtract from the overall confidence score.\n\n### Deciding on an Acceptable Confidence Score Threshold\n\nDifferent address cleanse projects can have radically different inputs. However, within each project, the inputs tend to repeat the same errors. For instance, some input datasets may be exclusively inputted manually and be prone to typos. Others may have a persistently missing datapoint such as organistation name or postcode. For this reason, it is important to understand that there is no absolute Confidence Score threshold. Instead, the acceptable confidence score must be determined on a project by project basis based on systematic errors present in the data and business goals.\n\nWhen determining an acceptable Confidence Score threshold you should load a subset of the dataset into a spreadsheet application like Excel and sort on the score. Scrolling from top-to-bottom you will be able to observe matches from best to worst. As you start to hit the lower quality searches, you will be able to roughly determine:\n- Which confidence scores indicate ambigious matches (i.e. up to building level only)\n- Which confidence scores indicate a poor or no match (i.e. the nearest matching address is too far from the input address)\n\nDepending on your business goals, you can also use the Match Levels to determine an acceptable match. For instance, do you need to match up to the throroughfare or building name only? Are accurate organisation names an important feature?\n',
    successDescription: 'Success',
  })
  .input(
    v.object({
      api_key: v.optional(ApiKeyParamSchema),
      query: v.pipe(
        v.string(),
        v.description('Freeform address input to cleanse\n'),
        v.metadata({ examples: ['10 Downing Street, London, SW2A 2BN'] }),
      ),
    }),
  )
  .output(CleanseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
