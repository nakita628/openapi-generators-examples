import { os } from '@orpc/server'
import * as z from 'zod'
import { BalanceSchema } from '../components'

export const getStromkontoBalances = os
  .route({
    method: 'GET',
    path: '/stromkonto/balances',
    tags: ['Stromkonto (Ledger)'],
    summary: 'Balances',
    description:
      'Stromkonto represents a core component of the Corrently Ecosystem. It is a ledger for green energy related transactions and gets heavily used by the public Web-UI on www.stromkonto.net . Beside of some decoration and reformating operations all data is backed by the [Energychain blockchain](https://github.com/energychain/) to provide consensus of balances and transactions. Use this API Endppoint if you prefere not to work with low level Distributed Ledger Technology (Blockchain).\n',
    successDescription: 'Success',
  })
  .input(z.object({ account: z.string().exactOptional() }))
  .output(z.array(BalanceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStromkontoChoices = os
  .route({
    method: 'GET',
    path: '/stromkonto/choices',
    tags: ['Stromkonto (Ledger)'],
    summary: 'Selectable Choices for customer',
    description: 'Signable choices (contract changes) for customer.\n',
    successDescription: 'Success',
  })
  .input(z.object({ account: z.string().exactOptional() }))
  .output(z.array(BalanceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStromkontoLogin = os
  .route({
    method: 'POST',
    path: '/stromkonto/login',
    tags: ['Stromkonto (Ledger)'],
    summary: 'Login (via Mail)',
    description:
      'Sends a mail to a given email address to login this user. This function makes life a bit easier in order to not having to deal with private key protection on the user side as a shared key is used to sign transactions onbehalf of a particular account.  However viewing consensus information (balances) are public and *might move* from account to account without prior notification. Best practice for third party uses is to always start a session with the login RESP call and only create a user in case the response indicates an `unregistered` status.\n',
    successDescription: 'Success',
  })
  .input(z.object({ email: z.string().exactOptional() }))
  .output(
    z.object({
      status: z
        .enum(['registered', 'unregistered'])
        .meta({
          description:
            'Registration status of a user. In case unregistered gets returned use the `register` endpoint to (re-)register.',
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStromkontoPrepareTransaction = os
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
    z.object({
      account: z
        .string()
        .meta({ description: 'Stromkonto account address of sender' })
        .exactOptional(),
      signature: z
        .string()
        .meta({
          description: 'Signature per Stromkonto setting (might be simple email confirmation link)',
        })
        .exactOptional(),
      to: z
        .string()
        .meta({ description: 'Stromkonto account address of reciever' })
        .exactOptional(),
      value: z
        .int()
        .meta({
          description: 'Amount to transfer (in Watthours for electricity, or pcs for trees)',
        })
        .exactOptional(),
      variation: z.enum(['gsb', 'erzeugung', 'eigenstrom', 'co2', 'baeume']).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postStromkontoRegister = os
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
    z.object({
      email: z.string().exactOptional(),
      first_name: z.string().exactOptional(),
      last_name: z.string().exactOptional(),
      zipcode: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
