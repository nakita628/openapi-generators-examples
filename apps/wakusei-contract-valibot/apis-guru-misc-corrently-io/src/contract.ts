import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  BalanceSchema,
  Componentsh0Schema,
  DispatchLocationSchema,
  EaseeChargerSchema,
  ForecastItemSchema,
  MarketDataSchema,
  OmmetersSchema,
  Tariffh0Schema,
} from './components'

export const contract = {
  getAlternativeEaseeLastSessions: oc
    .route({
      method: 'GET',
      path: '/alternative/easee/lastSessions',
      tags: ['easee'],
      summary:
        'Returns lastSession info for all easee wallboxes (chargers) given user has access to.',
      description: 'Refer to easee.cloud API for details.\n',
      successDescription: 'Success',
    })
    .input(v.object({ username: v.optional(v.string()), password: v.optional(v.string()) }))
    .output(v.array(EaseeChargerSchema)),
  getAlternativeOcppLastSessions: oc
    .route({
      method: 'GET',
      path: '/alternative/ocpp/lastSessions',
      tags: ['OCPP'],
      summary: 'Last Session Info',
      description:
        'Returns lastSession info of OCCP Cloud service for clearing in corrently ecosystem. Might be tested via [OCPP cloud simulator](https://ocpp.corrently.cloud).\nLast session Info of managed EV charging stations connected to the correnty ecosystem.\n',
      successDescription: 'Success',
    })
    .output(v.array(EaseeChargerSchema)),
  getAlternativeOpenmeterActivities: oc
    .route({
      method: 'GET',
      path: '/alternative/openmeter/activities',
      tags: ['OpenMETER'],
      summary:
        'Public shared smart meters installed in Germany and available for subservices and exploration.',
      description:
        'Provides a list of available meterrs in the OpenMETER project ( https://www.openmeter.de/ ) which grants access for analytics as data discovery.\n',
      successDescription: 'Success',
    })
    .output(v.array(OmmetersSchema)),
  getAlternativeOpenmeterMeters: oc
    .route({
      method: 'GET',
      path: '/alternative/openmeter/meters',
      tags: ['OpenMETER'],
      summary:
        'Public shared smart meters installed in Germany and available for subservices and exploration.',
      description:
        'Provides a list of available meterrs in the OpenMETER project ( https://www.openmeter.de/ ) which grants access for analytics as data discovery.\n',
      successDescription: 'Success',
    })
    .output(v.array(OmmetersSchema)),
  getAlternativeOpenmeterReadings: oc
    .route({
      method: 'GET',
      path: '/alternative/openmeter/readings',
      tags: ['OpenMETER'],
      summary:
        'Public shared smart meters installed in Germany and available for subservices and exploration.',
      description:
        'Provides a list of available meterrs in the OpenMETER project ( https://www.openmeter.de/ ) which grants access for analytics as data discovery.\n',
      successDescription: 'Success',
    })
    .output(v.array(OmmetersSchema)),
  getGsiBestHour: oc
    .route({
      method: 'GET',
      path: '/gsi/bestHour',
      tags: ['GreenPowerIndex (GrünstromIndex)', 'SmartHome'],
      summary: 'Get best hour (with most regional green energy) in a given timeframe.',
      description:
        'Simple Wrapper around the GreenPowerIndex for easy integration into almost any SmartHome system that allows access to a JSON/REST Service This endpoint is designed to indicate if a device should be turned on or off. (Switch state).\n',
      successDescription: 'Success',
    })
    .input(
      v.object({
        zip: v.optional(v.string()),
        key: v.optional(v.string()),
        timeframe: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        hours: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.pipe(v.boolean(), v.description('true if device should be turned on now. false if not.')),
    ),
  getGsiDispatch: oc
    .route({
      method: 'GET',
      path: '/gsi/dispatch',
      tags: ['GreenPowerIndex (GrünstromIndex)', 'Dispatch (Green Energy Distribution API)'],
      summary: 'Dispatch (Green Energy Distribution Schedule)',
      description:
        'Dispatch of green energy has two aspects to consider:\n  - Availability of gerneration facility (depends on weather and installed capacity)\n  - Demand of energy\nUsing the green power index (GrünstromIndex) we have received a tool to automate distribution of energy in order to prevent redispatch situations. Doing this alows to opimize resource usage (tactical) and leverage data for investment planning (strategic).\n',
      successDescription: 'Success',
    })
    .input(v.object({ zip: v.optional(v.string()), key: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          avg_distance_km: v.pipe(
            v.number(),
            v.description(
              'Averaged geospatial distance in kilometers between energy generation and usage at requested location.',
            ),
          ),
          dispatch_from: v.pipe(
            v.array(DispatchLocationSchema),
            v.description('List of current sources of green energy (into requested location)'),
          ),
          dispatch_target: v.pipe(
            v.array(DispatchLocationSchema),
            v.description('List of current targets of green energy (out of requested location)'),
          ),
          postmix: v.pipe(
            v.object({}),
            v.description('Green Energy Mix after dispatch of given city'),
          ),
          premix: v.pipe(
            v.object({}),
            v.description('Green Energy Mix prior to dispatch of given city'),
          ),
          timeframe: v.pipe(
            v.partial(
              v.object({
                end: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Ending time of window evaluated for this request/dispatches.'),
                ),
                start: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Starting time of window evaluated in order to get dispatches'),
                ),
              }),
            ),
            v.description('Evaluated timeframe for this request'),
          ),
        }),
      ),
    ),
  getGsiMarketdata: oc
    .route({
      method: 'GET',
      path: '/gsi/marketdata',
      tags: ['GreenPowerIndex (GrünstromIndex)'],
      summary: 'Marketdata',
      description:
        'Compatible to awattar (https://api.awattar.de/v1/marketdata) API interface but data comes from GreenPowerIndex instead of EPEXSpot.\n',
      successDescription: 'Success',
    })
    .input(v.object({ zip: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          data: v.pipe(
            v.array(MarketDataSchema),
            v.description('Energyprice for the upcomming hours'),
          ),
        }),
      ),
    ),
  getGsiPrediction: oc
    .route({
      method: 'GET',
      path: '/gsi/prediction',
      tags: ['GreenPowerIndex (GrünstromIndex)'],
      summary: 'Prediction',
      description:
        'Retrieval the GreenPowerIndex (GrünstromIndex) for a given city (by zipcode) in Germany.\n',
      successDescription: 'Success',
    })
    .input(v.object({ zip: v.optional(v.string()), key: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          forecast: v.pipe(
            v.array(ForecastItemSchema),
            v.description('Prediction for the upcomming hours'),
          ),
          location: v.pipe(
            v.partial(
              v.object({
                city: v.pipe(v.string(), v.description('Pretty Print city name')),
                zip: v.pipe(v.string(), v.description('Zipcode (Postleitzahl)')),
              }),
            ),
            v.description('Standarized location info sourced for prediction'),
          ),
          matrix: v.pipe(
            v.partial(
              v.object({
                h0: v.pipe(
                  v.partial(
                    v.object({
                      avg_1: v.pipe(v.string(), v.description('device should run in 1 hour')),
                      avg_2: v.pipe(v.string(), v.description('device should run in 2 hours')),
                      avg_3: v.pipe(v.string(), v.description('device should run in 3 hour')),
                    }),
                  ),
                  v.description('Indicates number of hours a device should run'),
                ),
              }),
            ),
            v.description('Device switching recommendation.'),
          ),
        }),
      ),
    ),
  getMeteringReading: oc
    .route({
      method: 'GET',
      path: '/metering/reading',
      tags: ['Metering (Decorator)'],
      summary: 'Meter Reading',
      description: 'Retrieves a metered reading using account (Stromkonto).\n',
      successDescription: 'Success',
    })
    .input(v.object({ account: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          '1.8.0': v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Reading as provided as input in Wh'),
          ),
          '1.8.1': v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Green energy calculated using Green Power Index (GrünstromIndex) in Wh'),
          ),
          '1.8.2': v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Grey energy calculated using Green Power Index (GrünstromIndex) in Wh'),
          ),
          _processingTime: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Time this reading got imported into consensus (e.q. signed timestamp).'),
          ),
          account: v.pipe(
            v.string(),
            v.description('Stromkonto/Metering address allocated (this is not the MELOID!)'),
          ),
          co2_g_oekostrom: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'CO2 Emission of metered energy in a green energy mix (e.q. Ökostromtarif)',
            ),
          ),
          co2_g_standard: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('CO2 Emission of metered energy in a standard mix'),
          ),
          credits: v.pipe(
            v.any(),
            v.description(
              'Update credits this meter has. Gets refilled automtically to prevent too frequent updates',
            ),
          ),
          timeStamp: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('API Consensus time this reading was fully received'),
          ),
          ttl: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Time to Live for this reader. If no update is provided it gets decommissioned.',
            ),
          ),
        }),
      ),
    ),
  postMeteringReading: oc
    .route({
      method: 'POST',
      path: '/metering/reading',
      tags: ['Metering (Decorator)'],
      summary: 'Meter Reading',
      description:
        'Post meter reading and get it decorated. Best practice is to first create a new Stromkonto with the register method and choose a nice secret to protect updates. Now regularly send updates to get readings (consumption) split into green power (1.8.1) and grey power (1.8.2).\n',
      successDescription: 'Success',
    })
    .input(
      v.partial(
        v.object({
          '1.8.0': v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Meter Reading (prefered in Wh)'),
          ),
          account: v.pipe(
            v.string(),
            v.description('Stromkonto account (address) associated with this metering.'),
          ),
          energy: v.pipe(v.pipe(v.number(), v.integer()), v.description('Alias for 1.8.0')),
          secret: v.pipe(
            v.string(),
            v.description(
              'Some private password you might choose on first update. However you need to use the same secret on every further posts.',
            ),
          ),
          value: v.pipe(v.pipe(v.number(), v.integer()), v.description('Alias for 1.8.0')),
          zip: v.pipe(v.string(), v.description('Zipcode (Postleitzahl) of metered location')),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          '1.8.0': v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Reading as provided as input in Wh'),
          ),
          '1.8.1': v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Green energy calculated using Green Power Index (GrünstromIndex) in Wh'),
          ),
          '1.8.2': v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Grey energy calculated using Green Power Index (GrünstromIndex) in Wh'),
          ),
          _processingTime: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Time this reading got imported into consensus (e.q. signed timestamp).'),
          ),
          account: v.pipe(
            v.string(),
            v.description('Stromkonto/Metering address allocated (this is not the MELOID!)'),
          ),
          co2_g_oekostrom: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'CO2 Emission of metered energy in a green energy mix (e.q. Ökostromtarif)',
            ),
          ),
          co2_g_standard: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('CO2 Emission of metered energy in a standard mix'),
          ),
          timeStamp: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('API Consensus time this reading was fully received'),
          ),
        }),
      ),
    ),
  postQuittungCommit: oc
    .route({
      method: 'POST',
      path: '/quittung/commit',
      tags: ['Strom-Quittung'],
      summary:
        'Finishs a collection of data and finalizes receipt. Use this method after collecting all data via quittung/prepare',
      description:
        'Uses collected fields or provided fields to create a final receipt (Strom-Quittung).\n',
      successDescription: 'Success',
    })
    .input(v.partial(v.object({ account: v.string() })))
    .output(
      v.pipe(
        v.string(),
        v.description(
          'Unique ID of a receipt. It might be used via https://api.corrently.io/v2.0/quittung/pdf?token= to retrieve a PDF version of receipt or via   https://corrently.de/service/quittung.html?token= to get online version.',
        ),
      ),
    ),
  postQuittungCreate: oc
    .route({
      method: 'POST',
      path: '/quittung/create',
      tags: ['Strom-Quittung'],
      summary: 'Create a receipt for an energy delivery (only valid in Germany).',
      description:
        'Creates a full featured receipt (Quittung) for an energy delivery as it appears on a charging session or similar events. Allows to embed receipt generation directly into external services.\n',
      successDescription: 'Success',
    })
    .input(v.partial(v.object({ email: v.string() })))
    .output(
      v.pipe(
        v.string(),
        v.description(
          "Token for this receipt. It might be extended as 'token' parameter to retrieve actual receipt [sample](https://corrently.de/service/quittung.html?token=0x3C4750bf93aa96e55A0d60be334B6b6E14DCe5bc)",
        ),
      ),
    ),
  postQuittungPrepare: oc
    .route({
      method: 'POST',
      path: '/quittung/prepare',
      tags: ['Strom-Quittung'],
      summary: 'Allows to collect data with several requests (or a single) for a receipt.',
      description:
        'During the first call an account parameter will be returned within the result object. Any other parameter will be set inside the preperation. If account is put into body/request in following requests, the existing collection will be extended/updated with the provided body parameters/values.\n',
      successDescription: 'Success',
    })
    .input(v.partial(v.object({ account: v.string() })))
    .output(
      v.pipe(v.string(), v.description('All collected values for an account (eq. session).')),
    ),
  postQuittungTse: oc
    .route({
      method: 'POST',
      path: '/quittung/tse',
      tags: ['Strom-Quittung', 'TSE'],
      summary:
        'Retrieve TSE (Technische Sicherheitseinrichtung) Data for a given receipt (Strom-Quittung).',
      description:
        'Allows to retrieve all relevant data assiciated to a TSE service call. E.q. Input parameters, public key and signature.\n',
      successDescription: 'Success',
    })
    .input(v.object({ account: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          data: v.pipe(v.any(), v.description('JSON object that got signed by TSE.')),
          publickey: v.pipe(v.string(), v.description('Public Key of TSE')),
          raw: v.pipe(
            v.string(),
            v.description('Datastring of JSON Object as it got used to create signature.'),
          ),
          signature: v.pipe(
            v.string(),
            v.description(
              'Resulting signature by signing raw datastring using private key of TSE.',
            ),
          ),
        }),
      ),
    ),
  postQuittungTsedata: oc
    .route({
      method: 'POST',
      path: '/quittung/tsedata',
      tags: ['Strom-Quittung', 'TSE'],
      summary:
        'Retrieve TSE (Technische Sicherheitseinrichtung) raw data  only for a given receipt (Strom-Quittung).',
      description: 'Allows to retrieve input string for a signing process.\n',
      successDescription: 'Success',
    })
    .input(v.object({ account: v.optional(v.string()) })),
  postQuittungTsesignature: oc
    .route({
      method: 'POST',
      path: '/quittung/tsesignature',
      tags: ['Strom-Quittung', 'TSE'],
      summary:
        'Retrieve TSE (Technische Sicherheitseinrichtung) Signature only for a given receipt (Strom-Quittung).',
      description: 'Allows to retrieve digital signature for a given receipt.\n',
      successDescription: 'Success',
    })
    .input(v.object({ account: v.optional(v.string()) })),
  getQuittungZugferd: oc
    .route({
      method: 'GET',
      path: '/quittung/zugferd',
      tags: ['Strom-Quittung', 'TSE'],
      summary: 'Retrieve Zugferd XML for a given receipt (Strom-Quittung).',
      description: 'Allows to retrieve XML of the zugferd invoice.\n',
      successDescription: 'Success',
    })
    .input(v.object({ account: v.optional(v.string()) })),
  getStromkontoBalances: oc
    .route({
      method: 'GET',
      path: '/stromkonto/balances',
      tags: ['Stromkonto (Ledger)'],
      summary: 'Balances',
      description:
        'Stromkonto represents a core component of the Corrently Ecosystem. It is a ledger for green energy related transactions and gets heavily used by the public Web-UI on www.stromkonto.net . Beside of some decoration and reformating operations all data is backed by the [Energychain blockchain](https://github.com/energychain/) to provide consensus of balances and transactions. Use this API Endppoint if you prefere not to work with low level Distributed Ledger Technology (Blockchain).\n',
      successDescription: 'Success',
    })
    .input(v.object({ account: v.optional(v.string()) }))
    .output(v.array(BalanceSchema)),
  getStromkontoChoices: oc
    .route({
      method: 'GET',
      path: '/stromkonto/choices',
      tags: ['Stromkonto (Ledger)'],
      summary: 'Selectable Choices for customer',
      description: 'Signable choices (contract changes) for customer.\n',
      successDescription: 'Success',
    })
    .input(v.object({ account: v.optional(v.string()) }))
    .output(v.array(BalanceSchema)),
  postStromkontoLogin: oc
    .route({
      method: 'POST',
      path: '/stromkonto/login',
      tags: ['Stromkonto (Ledger)'],
      summary: 'Login (via Mail)',
      description:
        'Sends a mail to a given email address to login this user. This function makes life a bit easier in order to not having to deal with private key protection on the user side as a shared key is used to sign transactions onbehalf of a particular account.  However viewing consensus information (balances) are public and *might move* from account to account without prior notification. Best practice for third party uses is to always start a session with the login RESP call and only create a user in case the response indicates an `unregistered` status.\n',
      successDescription: 'Success',
    })
    .input(v.partial(v.object({ email: v.string() })))
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.picklist(['registered', 'unregistered']),
            v.description(
              'Registration status of a user. In case unregistered gets returned use the `register` endpoint to (re-)register.',
            ),
          ),
        }),
      ),
    ),
  postStromkontoPrepareTransaction: oc
    .route({
      method: 'POST',
      path: '/stromkonto/prepareTransaction',
      tags: ['Stromkonto (Ledger)'],
      summary: 'Prepare Transaction',
      description:
        'Prepares and inques a transaction (transfer) between two accounts (Stromkonten). This might be used to send any balanced entity. Using this endpoint will only prepare the transaction and enques it for signing and countersigning. This is done from within the user UI using validation process. Note: This API method does not validate any transations. In other words authentication, authorization, validation and actual transfer of value is done using a smart contract during processing in the energy blockchain.\n',
      successDescription: 'Success',
    })
    .input(
      v.partial(
        v.object({
          account: v.pipe(v.string(), v.description('Stromkonto account address of sender')),
          signature: v.pipe(
            v.string(),
            v.description(
              'Signature per Stromkonto setting (might be simple email confirmation link)',
            ),
          ),
          to: v.pipe(v.string(), v.description('Stromkonto account address of reciever')),
          value: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Amount to transfer (in Watthours for electricity, or pcs for trees)'),
          ),
          variation: v.picklist(['gsb', 'erzeugung', 'eigenstrom', 'co2', 'baeume']),
        }),
      ),
    ),
  postStromkontoRegister: oc
    .route({
      method: 'POST',
      path: '/stromkonto/register',
      tags: ['Stromkonto (Ledger)'],
      summary: 'Register (new Stromkonto)',
      description:
        'Calling this method with an unregistered (new) email will create a new account (Stromkonto) with all balances having a value of `0` and no transaction history. In addition some basic properties like region and zipcode are set to allow further operation of account.\n',
      successDescription: 'Success',
    })
    .input(
      v.partial(
        v.object({
          email: v.string(),
          first_name: v.string(),
          last_name: v.string(),
          zipcode: v.string(),
        }),
      ),
    ),
  getTariffComponents: oc
    .route({
      method: 'GET',
      path: '/tariff/components',
      tags: ['Tariff (Price API)'],
      summary: 'Energy Tariff price components',
      description:
        'Provides insides into the different cost components of energy for a private household.\nSample Request: https://api.corrently.io/v2.0/tariff/components?email=demo%40corrently.io&zip=69168&kwha=3300\n',
      successDescription: 'Success',
    })
    .input(
      v.object({
        zipcode: v.optional(v.string()),
        email: v.optional(v.string()),
        kwha: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        milliseconds: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        wh: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(Componentsh0Schema),
  getTariffSlph0: oc
    .route({
      method: 'GET',
      path: '/tariff/slph0',
      tags: ['Tariff (Price API)'],
      summary: 'Energy Tariff information',
      description:
        'Provides pricing data for private households with standard load profiles (Standardlastprofil H0).\n',
      successDescription: 'Success',
    })
    .input(v.object({ zipcode: v.optional(v.string()) }))
    .output(v.array(Tariffh0Schema)),
  getWimStatus: oc
    .route({
      method: 'GET',
      path: '/wim/status',
      tags: ['WiM (Wechselprozesse im Messwesen Strom - Status API)'],
      summary: 'WiM Proess Informtion',
      description:
        'Access to status information of an existing metering change and allocation process.\n',
      successDescription: 'Success',
    })
    .input(v.object({ vid: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          wim_started: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Starting time of process'),
            v.metadata({ examples: [1615914297977] }),
          ),
          wim_status: v.pipe(
            v.string(),
            v.description('Latest Status'),
            v.metadata({ examples: ['Erfolgreiche Prüfung'] }),
          ),
        }),
      ),
    ),
}
