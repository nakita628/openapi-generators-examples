import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  NiResponseAsyncSchema,
  NiResponseJsonAdvancedRoamingUnknownSchema,
  NiResponseJsonAdvancedSyncSchema,
  NiResponseJsonBasicSchema,
  NiResponseJsonStandardSchema,
} from './components'

export const contract = {
  getAdvancedAsyncFormat: oc
    .route({
      method: 'GET',
      path: '/advanced/async/{format}',
      summary: 'Advanced Number Insight (async)',
      description:
        'Provides [advanced number insight](/number-insight/overview#basic-standard-and-advanced-apis) number information **asynchronously** using the URL specified in the `callback` parameter.  recommends asynchronous use of the Number Insight Advanced API, to avoid timeouts.\n\nNote that this endpoint also supports `POST` requests.\n',
    })
    .input(
      type({
        format: type("'json' | 'xml'"),
        callback: type('string'),
        number: type('string').and(/^[0-9-+\(\)\s]*$/),
        'country?': type('string').and(/[A-Z]{2}/),
        'cnam?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'ip?': type('string'),
      }),
    )
    .output(NiResponseAsyncSchema),
  getAdvancedFormat: oc
    .route({
      method: 'GET',
      path: '/advanced/{format}',
      summary: 'Advanced Number Insight (sync)',
      description:
        'Provides [advanced number insight](/number-insight/overview#basic-standard-and-advanced-apis) information about a number synchronously, in the same way that the basic and standard endpoints do.\n\nVonage recommends accessing the Advanced API **asynchronously** using the `/advanced/async` endpoint, to avoid timeouts.\n\nNote that this endpoint also supports `POST` requests.\n',
    })
    .input(
      type({
        format: type("'json' | 'xml'"),
        'real_time_data?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        number: type('string').and(/^[0-9-+\(\)\s]*$/),
        'country?': type('string').and(/[A-Z]{2}/),
        'cnam?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'ip?': type('string'),
      }),
    )
    .output(type(NiResponseJsonAdvancedSyncSchema).or(NiResponseJsonAdvancedRoamingUnknownSchema)),
  getBasicFormat: oc
    .route({
      method: 'GET',
      path: '/basic/{format}',
      summary: 'Basic Number Insight',
      description:
        'Provides [basic number insight](/number-insight/overview#basic-standard-and-advanced-apis) information about a number.\n\nNote that this endpoint also supports `POST` requests.\n',
    })
    .input(
      type({
        format: type("'json' | 'xml'"),
        number: type('string').and(/^[0-9-+\(\)\s]*$/),
        'country?': type('string').and(/[A-Z]{2}/),
      }),
    )
    .output(NiResponseJsonBasicSchema),
  getStandardFormat: oc
    .route({
      method: 'GET',
      path: '/standard/{format}',
      summary: 'Standard Number Insight',
      description:
        'Provides [standard number insight](/number-insight/overview#basic-standard-and-advanced-apis) information about a number.\n\nNote that this endpoint also supports `POST` requests.\n',
    })
    .input(
      type({
        format: type("'json' | 'xml'"),
        number: type('string').and(/^[0-9-+\(\)\s]*$/),
        'country?': type('string').and(/[A-Z]{2}/),
        'cnam?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(NiResponseJsonStandardSchema),
}
