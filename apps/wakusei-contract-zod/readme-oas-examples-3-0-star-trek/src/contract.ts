import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AnimalBaseResponseSchema,
  AnimalFullResponseSchema,
  AstronomicalObjectBaseResponseSchema,
  AstronomicalObjectFullResponseSchema,
  BookBaseResponseSchema,
  BookCollectionBaseResponseSchema,
  BookCollectionFullResponseSchema,
  BookFullResponseSchema,
  BookSeriesBaseResponseSchema,
  BookSeriesFullResponseSchema,
  CharacterBaseResponseSchema,
  CharacterFullResponseSchema,
  ComicCollectionBaseResponseSchema,
  ComicCollectionFullResponseSchema,
  ComicSeriesBaseResponseSchema,
  ComicSeriesFullResponseSchema,
  ComicStripBaseResponseSchema,
  ComicStripFullResponseSchema,
  ComicsBaseResponseSchema,
  ComicsFullResponseSchema,
  CompanyBaseResponseSchema,
  CompanyFullResponseSchema,
  ConflictBaseResponseSchema,
  ConflictFullResponseSchema,
  ElementBaseResponseSchema,
  ElementFullResponseSchema,
  EpisodeBaseResponseSchema,
  EpisodeFullResponseSchema,
  FoodBaseResponseSchema,
  FoodFullResponseSchema,
  LiteratureBaseResponseSchema,
  LiteratureFullResponseSchema,
  LocationBaseResponseSchema,
  LocationFullResponseSchema,
  MagazineBaseResponseSchema,
  MagazineFullResponseSchema,
  MagazineSeriesBaseResponseSchema,
  MagazineSeriesFullResponseSchema,
  MaterialBaseResponseSchema,
  MaterialFullResponseSchema,
  MedicalConditionBaseResponseSchema,
  MedicalConditionFullResponseSchema,
  MovieBaseResponseSchema,
  MovieFullResponseSchema,
  OccupationBaseResponseSchema,
  OccupationFullResponseSchema,
  OrganizationBaseResponseSchema,
  OrganizationFullResponseSchema,
  PerformerBaseResponseSchema,
  PerformerFullResponseSchema,
  SeasonBaseResponseSchema,
  SeasonFullResponseSchema,
  SeriesBaseResponseSchema,
  SeriesFullResponseSchema,
  SoundtrackBaseResponseSchema,
  SoundtrackFullResponseSchema,
  SpacecraftBaseResponseSchema,
  SpacecraftClassBaseResponseSchema,
  SpacecraftClassFullResponseSchema,
  SpacecraftFullResponseSchema,
  SpeciesBaseResponseSchema,
  SpeciesFullResponseSchema,
  StaffBaseResponseSchema,
  StaffFullResponseSchema,
  TechnologyBaseResponseSchema,
  TechnologyFullResponseSchema,
  TitleBaseResponseSchema,
  TitleFullResponseSchema,
  TradingCardBaseResponseSchema,
  TradingCardDeckBaseResponseSchema,
  TradingCardDeckFullResponseSchema,
  TradingCardFullResponseSchema,
  TradingCardSetBaseResponseSchema,
  TradingCardSetFullResponseSchema,
  VideoGameBaseResponseSchema,
  VideoGameFullResponseSchema,
  VideoReleaseBaseResponseSchema,
  VideoReleaseFullResponseSchema,
  WeaponBaseResponseSchema,
  WeaponFullResponseSchema,
} from './components'

export const contract = {
  getAnimal: oc
    .route({
      method: 'GET',
      path: '/animal',
      tags: ['Animal'],
      description: 'Retrival of a single animal',
    })
    .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
    .output(AnimalFullResponseSchema),
  getAnimalSearch: oc
    .route({
      method: 'GET',
      path: '/animal/search',
      tags: ['Animal'],
      description: 'Pagination over animals',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(AnimalBaseResponseSchema),
  postAnimalSearch: oc
    .route({
      method: 'POST',
      path: '/animal/search',
      tags: ['Animal'],
      description: 'Searching animals',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(AnimalBaseResponseSchema),
  getAstronomicalObject: oc
    .route({
      method: 'GET',
      path: '/astronomicalObject',
      tags: ['AstronomicalObject'],
      description: 'Retrival of a single astronomical object',
    })
    .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
    .output(AstronomicalObjectFullResponseSchema),
  getAstronomicalObjectSearch: oc
    .route({
      method: 'GET',
      path: '/astronomicalObject/search',
      tags: ['AstronomicalObject'],
      description: 'Pagination over astronomical objects',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(AstronomicalObjectBaseResponseSchema),
  postAstronomicalObjectSearch: oc
    .route({
      method: 'POST',
      path: '/astronomicalObject/search',
      tags: ['AstronomicalObject'],
      description: 'Searching astronomical objects',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(AstronomicalObjectBaseResponseSchema),
  getBook: oc
    .route({
      method: 'GET',
      path: '/book',
      tags: ['Book'],
      description: 'Retrival of a single book',
    })
    .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
    .output(BookFullResponseSchema),
  getBookSearch: oc
    .route({
      method: 'GET',
      path: '/book/search',
      tags: ['Book'],
      description: 'Pagination over books',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(BookBaseResponseSchema),
  postBookSearch: oc
    .route({ method: 'POST', path: '/book/search', tags: ['Book'], description: 'Searching books' })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(BookBaseResponseSchema),
  getBookCollection: oc
    .route({
      method: 'GET',
      path: '/bookCollection',
      tags: ['BookCollection'],
      description: 'Retrival of a single book collection',
    })
    .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
    .output(BookCollectionFullResponseSchema),
  getBookCollectionSearch: oc
    .route({
      method: 'GET',
      path: '/bookCollection/search',
      tags: ['BookCollection'],
      description: 'Pagination over book collections',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(BookCollectionBaseResponseSchema),
  postBookCollectionSearch: oc
    .route({
      method: 'POST',
      path: '/bookCollection/search',
      tags: ['BookCollection'],
      description: 'Searching book collections',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(BookCollectionBaseResponseSchema),
  getBookSeries: oc
    .route({
      method: 'GET',
      path: '/bookSeries',
      tags: ['BookSeries'],
      description: 'Retrival of a single book series',
    })
    .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
    .output(BookSeriesFullResponseSchema),
  getBookSeriesSearch: oc
    .route({
      method: 'GET',
      path: '/bookSeries/search',
      tags: ['BookSeries'],
      description: 'Pagination over book series',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(BookSeriesBaseResponseSchema),
  postBookSeriesSearch: oc
    .route({
      method: 'POST',
      path: '/bookSeries/search',
      tags: ['BookSeries'],
      description: 'Searching book series',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(BookSeriesBaseResponseSchema),
  getCharacter: oc
    .route({
      method: 'GET',
      path: '/character',
      tags: ['Character'],
      description: 'Retrival of a single character',
    })
    .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
    .output(CharacterFullResponseSchema),
  getCharacterSearch: oc
    .route({
      method: 'GET',
      path: '/character/search',
      tags: ['Character'],
      description: 'Pagination over characters',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(CharacterBaseResponseSchema),
  postCharacterSearch: oc
    .route({
      method: 'POST',
      path: '/character/search',
      tags: ['Character'],
      description: 'Searching characters',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(CharacterBaseResponseSchema),
  getComics: oc
    .route({
      method: 'GET',
      path: '/comics',
      tags: ['Comics'],
      description: 'Retrival of a single comics',
    })
    .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
    .output(ComicsFullResponseSchema),
  getComicsSearch: oc
    .route({
      method: 'GET',
      path: '/comics/search',
      tags: ['Comics'],
      description: 'Pagination over comics',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(ComicsBaseResponseSchema),
  postComicsSearch: oc
    .route({
      method: 'POST',
      path: '/comics/search',
      tags: ['Comics'],
      description: 'Searching comics',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(ComicsBaseResponseSchema),
  getComicCollection: oc
    .route({
      method: 'GET',
      path: '/comicCollection',
      tags: ['ComicCollection'],
      description: 'Retrival of a single comic collection',
    })
    .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
    .output(ComicCollectionFullResponseSchema),
  getComicCollectionSearch: oc
    .route({
      method: 'GET',
      path: '/comicCollection/search',
      tags: ['ComicCollection'],
      description: 'Pagination over comic collections',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(ComicCollectionBaseResponseSchema),
  postComicCollectionSearch: oc
    .route({
      method: 'POST',
      path: '/comicCollection/search',
      tags: ['ComicCollection'],
      description: 'Searching comic collections',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(ComicCollectionBaseResponseSchema),
  getComicSeries: oc
    .route({
      method: 'GET',
      path: '/comicSeries',
      tags: ['ComicSeries'],
      description: 'Retrival of a single comic series',
    })
    .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
    .output(ComicSeriesFullResponseSchema),
  getComicSeriesSearch: oc
    .route({
      method: 'GET',
      path: '/comicSeries/search',
      tags: ['ComicSeries'],
      description: 'Pagination over comic series',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(ComicSeriesBaseResponseSchema),
  postComicSeriesSearch: oc
    .route({
      method: 'POST',
      path: '/comicSeries/search',
      tags: ['ComicSeries'],
      description: 'Searching comic series',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(ComicSeriesBaseResponseSchema),
  getComicStrip: oc
    .route({
      method: 'GET',
      path: '/comicStrip',
      tags: ['ComicStrip'],
      description: 'Retrival of a single comic strip',
    })
    .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
    .output(ComicStripFullResponseSchema),
  getComicStripSearch: oc
    .route({
      method: 'GET',
      path: '/comicStrip/search',
      tags: ['ComicStrip'],
      description: 'Pagination over comic strips',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(ComicStripBaseResponseSchema),
  postComicStripSearch: oc
    .route({
      method: 'POST',
      path: '/comicStrip/search',
      tags: ['ComicStrip'],
      description: 'Searching comic strips',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(ComicStripBaseResponseSchema),
  getCompany: oc
    .route({
      method: 'GET',
      path: '/company',
      tags: ['Company'],
      description: 'Retrival of a single company',
    })
    .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
    .output(CompanyFullResponseSchema),
  getCompanySearch: oc
    .route({
      method: 'GET',
      path: '/company/search',
      tags: ['Company'],
      description: 'Pagination over companies',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(CompanyBaseResponseSchema),
  postCompanySearch: oc
    .route({
      method: 'POST',
      path: '/company/search',
      tags: ['Company'],
      description: 'Searching companies',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(CompanyBaseResponseSchema),
  getConflict: oc
    .route({
      method: 'GET',
      path: '/conflict',
      tags: ['Conflict'],
      description: 'Retrival of a single conflict',
    })
    .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
    .output(ConflictFullResponseSchema),
  getConflictSearch: oc
    .route({
      method: 'GET',
      path: '/conflict/search',
      tags: ['Conflict'],
      description: 'Pagination over conflicts',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(ConflictBaseResponseSchema),
  postConflictSearch: oc
    .route({
      method: 'POST',
      path: '/conflict/search',
      tags: ['Conflict'],
      description: 'Searching conflicts',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(ConflictBaseResponseSchema),
  getElement: oc
    .route({
      method: 'GET',
      path: '/element',
      tags: ['Element'],
      description: 'Retrival of a single element',
    })
    .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
    .output(ElementFullResponseSchema),
  getElementSearch: oc
    .route({
      method: 'GET',
      path: '/element/search',
      tags: ['Element'],
      description: 'Pagination over elements',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(ElementBaseResponseSchema),
  postElementSearch: oc
    .route({
      method: 'POST',
      path: '/element/search',
      tags: ['Element'],
      description: 'Searching elements',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(ElementBaseResponseSchema),
  getEpisode: oc
    .route({
      method: 'GET',
      path: '/episode',
      tags: ['Episode'],
      description: 'Retrival of a single episode',
    })
    .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
    .output(EpisodeFullResponseSchema),
  getEpisodeSearch: oc
    .route({
      method: 'GET',
      path: '/episode/search',
      tags: ['Episode'],
      description: 'Pagination over episodes',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(EpisodeBaseResponseSchema),
  postEpisodeSearch: oc
    .route({
      method: 'POST',
      path: '/episode/search',
      tags: ['Episode'],
      description: 'Searching episodes',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(EpisodeBaseResponseSchema),
  getFood: oc
    .route({
      method: 'GET',
      path: '/food',
      tags: ['Food'],
      description: 'Retrival of a single food',
    })
    .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
    .output(FoodFullResponseSchema),
  getFoodSearch: oc
    .route({
      method: 'GET',
      path: '/food/search',
      tags: ['Food'],
      description: 'Pagination over foods',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(FoodBaseResponseSchema),
  postFoodSearch: oc
    .route({ method: 'POST', path: '/food/search', tags: ['Food'], description: 'Searching foods' })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(FoodBaseResponseSchema),
  getLiterature: oc
    .route({
      method: 'GET',
      path: '/literature',
      tags: ['Literature'],
      description: 'Retrival of a single literature',
    })
    .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
    .output(LiteratureFullResponseSchema),
  getLiteratureSearch: oc
    .route({
      method: 'GET',
      path: '/literature/search',
      tags: ['Literature'],
      description: 'Pagination over literature',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(LiteratureBaseResponseSchema),
  postLiteratureSearch: oc
    .route({
      method: 'POST',
      path: '/literature/search',
      tags: ['Literature'],
      description: 'Searching literature',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(LiteratureBaseResponseSchema),
  getLocation: oc
    .route({
      method: 'GET',
      path: '/location',
      tags: ['Location'],
      description: 'Retrival of a single location',
    })
    .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
    .output(LocationFullResponseSchema),
  getLocationSearch: oc
    .route({
      method: 'GET',
      path: '/location/search',
      tags: ['Location'],
      description: 'Pagination over locations',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(LocationBaseResponseSchema),
  postLocationSearch: oc
    .route({
      method: 'POST',
      path: '/location/search',
      tags: ['Location'],
      description: 'Searching locations',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(LocationBaseResponseSchema),
  getMagazine: oc
    .route({
      method: 'GET',
      path: '/magazine',
      tags: ['Magazine'],
      description: 'Retrival of a single magazine',
    })
    .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
    .output(MagazineFullResponseSchema),
  getMagazineSearch: oc
    .route({
      method: 'GET',
      path: '/magazine/search',
      tags: ['Magazine'],
      description: 'Pagination over magazines',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(MagazineBaseResponseSchema),
  postMagazineSearch: oc
    .route({
      method: 'POST',
      path: '/magazine/search',
      tags: ['Magazine'],
      description: 'Searching magazines',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(MagazineBaseResponseSchema),
  getMagazineSeries: oc
    .route({
      method: 'GET',
      path: '/magazineSeries',
      tags: ['MagazineSeries'],
      description: 'Retrival of a single magazine series',
    })
    .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
    .output(MagazineSeriesFullResponseSchema),
  getMagazineSeriesSearch: oc
    .route({
      method: 'GET',
      path: '/magazineSeries/search',
      tags: ['MagazineSeries'],
      description: 'Pagination over magazine series',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(MagazineSeriesBaseResponseSchema),
  postMagazineSeriesSearch: oc
    .route({
      method: 'POST',
      path: '/magazineSeries/search',
      tags: ['MagazineSeries'],
      description: 'Searching magazine series',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(MagazineSeriesBaseResponseSchema),
  getMaterial: oc
    .route({
      method: 'GET',
      path: '/material',
      tags: ['Material'],
      description: 'Retrival of a single material',
    })
    .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
    .output(MaterialFullResponseSchema),
  getMaterialSearch: oc
    .route({
      method: 'GET',
      path: '/material/search',
      tags: ['Material'],
      description: 'Pagination over materials',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(MaterialBaseResponseSchema),
  postMaterialSearch: oc
    .route({
      method: 'POST',
      path: '/material/search',
      tags: ['Material'],
      description: 'Searching materials',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(MaterialBaseResponseSchema),
  getMedicalCondition: oc
    .route({
      method: 'GET',
      path: '/medicalCondition',
      tags: ['MedicalCondition'],
      description: 'Retrival of a single medical condition',
    })
    .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
    .output(MedicalConditionFullResponseSchema),
  getMedicalConditionSearch: oc
    .route({
      method: 'GET',
      path: '/medicalCondition/search',
      tags: ['MedicalCondition'],
      description: 'Pagination over medical conditions',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(MedicalConditionBaseResponseSchema),
  postMedicalConditionSearch: oc
    .route({
      method: 'POST',
      path: '/medicalCondition/search',
      tags: ['MedicalCondition'],
      description: 'Searching medical conditions',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(MedicalConditionBaseResponseSchema),
  getMovie: oc
    .route({
      method: 'GET',
      path: '/movie',
      tags: ['Movie'],
      description: 'Retrival of a single movie',
    })
    .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
    .output(MovieFullResponseSchema),
  getMovieSearch: oc
    .route({
      method: 'GET',
      path: '/movie/search',
      tags: ['Movie'],
      description: 'Pagination over movies',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(MovieBaseResponseSchema),
  postMovieSearch: oc
    .route({
      method: 'POST',
      path: '/movie/search',
      tags: ['Movie'],
      description: 'Searching movies',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(MovieBaseResponseSchema),
  getOccupation: oc
    .route({
      method: 'GET',
      path: '/occupation',
      tags: ['Occupation'],
      description: 'Retrival of a single occupation',
    })
    .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
    .output(OccupationFullResponseSchema),
  getOccupationSearch: oc
    .route({
      method: 'GET',
      path: '/occupation/search',
      tags: ['Occupation'],
      description: 'Pagination over occupations',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(OccupationBaseResponseSchema),
  postOccupationSearch: oc
    .route({
      method: 'POST',
      path: '/occupation/search',
      tags: ['Occupation'],
      description: 'Searching occupations',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(OccupationBaseResponseSchema),
  getOrganization: oc
    .route({
      method: 'GET',
      path: '/organization',
      tags: ['Organization'],
      description: 'Retrival of a single organization',
    })
    .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
    .output(OrganizationFullResponseSchema),
  getOrganizationSearch: oc
    .route({
      method: 'GET',
      path: '/organization/search',
      tags: ['Organization'],
      description: 'Pagination over organizations',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(OrganizationBaseResponseSchema),
  postOrganizationSearch: oc
    .route({
      method: 'POST',
      path: '/organization/search',
      tags: ['Organization'],
      description: 'Searching organizations',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(OrganizationBaseResponseSchema),
  getPerformer: oc
    .route({
      method: 'GET',
      path: '/performer',
      tags: ['Performer'],
      description: 'Retrival of a single performer',
    })
    .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
    .output(PerformerFullResponseSchema),
  getPerformerSearch: oc
    .route({
      method: 'GET',
      path: '/performer/search',
      tags: ['Performer'],
      description: 'Pagination over performers',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(PerformerBaseResponseSchema),
  postPerformerSearch: oc
    .route({
      method: 'POST',
      path: '/performer/search',
      tags: ['Performer'],
      description: 'Searching performers',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(PerformerBaseResponseSchema),
  getSeason: oc
    .route({
      method: 'GET',
      path: '/season',
      tags: ['Season'],
      description: 'Retrival of a single season',
    })
    .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
    .output(SeasonFullResponseSchema),
  getSeasonSearch: oc
    .route({
      method: 'GET',
      path: '/season/search',
      tags: ['Season'],
      description: 'Pagination over seasons',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(SeasonBaseResponseSchema),
  postSeasonSearch: oc
    .route({
      method: 'POST',
      path: '/season/search',
      tags: ['Season'],
      description: 'Searching seasons',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(SeasonBaseResponseSchema),
  getSeries: oc
    .route({
      method: 'GET',
      path: '/series',
      tags: ['Series'],
      description: 'Retrival of a single series',
    })
    .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
    .output(SeriesFullResponseSchema),
  getSeriesSearch: oc
    .route({
      method: 'GET',
      path: '/series/search',
      tags: ['Series'],
      description: 'Pagination over series',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(SeriesBaseResponseSchema),
  postSeriesSearch: oc
    .route({
      method: 'POST',
      path: '/series/search',
      tags: ['Series'],
      description: 'Searching series',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(SeriesBaseResponseSchema),
  getSoundtrack: oc
    .route({
      method: 'GET',
      path: '/soundtrack',
      tags: ['Soundtrack'],
      description: 'Retrival of a single soundtrack',
    })
    .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
    .output(SoundtrackFullResponseSchema),
  getSoundtrackSearch: oc
    .route({
      method: 'GET',
      path: '/soundtrack/search',
      tags: ['Soundtrack'],
      description: 'Pagination over soundtracks',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(SoundtrackBaseResponseSchema),
  postSoundtrackSearch: oc
    .route({
      method: 'POST',
      path: '/soundtrack/search',
      tags: ['Soundtrack'],
      description: 'Searching soundtracks',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(SoundtrackBaseResponseSchema),
  getSpacecraft: oc
    .route({
      method: 'GET',
      path: '/spacecraft',
      tags: ['Spacecraft'],
      description: 'Retrival of a single spacecraft',
    })
    .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
    .output(SpacecraftFullResponseSchema),
  getSpacecraftSearch: oc
    .route({
      method: 'GET',
      path: '/spacecraft/search',
      tags: ['Spacecraft'],
      description: 'Pagination over spacecrafts',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(SpacecraftBaseResponseSchema),
  postSpacecraftSearch: oc
    .route({
      method: 'POST',
      path: '/spacecraft/search',
      tags: ['Spacecraft'],
      description: 'Searching spacecrafts',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(SpacecraftBaseResponseSchema),
  getSpacecraftClass: oc
    .route({
      method: 'GET',
      path: '/spacecraftClass',
      tags: ['SpacecraftClass'],
      description: 'Retrival of a single spacecraft class',
    })
    .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
    .output(SpacecraftClassFullResponseSchema),
  getSpacecraftClassSearch: oc
    .route({
      method: 'GET',
      path: '/spacecraftClass/search',
      tags: ['SpacecraftClass'],
      description: 'Pagination over spacecraft classes',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(SpacecraftClassBaseResponseSchema),
  postSpacecraftClassSearch: oc
    .route({
      method: 'POST',
      path: '/spacecraftClass/search',
      tags: ['SpacecraftClass'],
      description: 'Searching spacecraft classes',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(SpacecraftClassBaseResponseSchema),
  getSpecies: oc
    .route({
      method: 'GET',
      path: '/species',
      tags: ['Species'],
      description: 'Retrival of a single species',
    })
    .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
    .output(SpeciesFullResponseSchema),
  getSpeciesSearch: oc
    .route({
      method: 'GET',
      path: '/species/search',
      tags: ['Species'],
      description: 'Pagination over species',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(SpeciesBaseResponseSchema),
  postSpeciesSearch: oc
    .route({
      method: 'POST',
      path: '/species/search',
      tags: ['Species'],
      description: 'Searching species',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(SpeciesBaseResponseSchema),
  getStaff: oc
    .route({
      method: 'GET',
      path: '/staff',
      tags: ['Staff'],
      description: 'Retrival of a single staff',
    })
    .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
    .output(StaffFullResponseSchema),
  getStaffSearch: oc
    .route({
      method: 'GET',
      path: '/staff/search',
      tags: ['Staff'],
      description: 'Pagination over staff',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(StaffBaseResponseSchema),
  postStaffSearch: oc
    .route({
      method: 'POST',
      path: '/staff/search',
      tags: ['Staff'],
      description: 'Searching staff',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(StaffBaseResponseSchema),
  getTechnology: oc
    .route({
      method: 'GET',
      path: '/technology',
      tags: ['Technology'],
      description: 'Retrival of a single technology',
    })
    .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
    .output(TechnologyFullResponseSchema),
  getTechnologySearch: oc
    .route({
      method: 'GET',
      path: '/technology/search',
      tags: ['Technology'],
      description: 'Pagination over technology',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(TechnologyBaseResponseSchema),
  postTechnologySearch: oc
    .route({
      method: 'POST',
      path: '/technology/search',
      tags: ['Technology'],
      description: 'Searching technology',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(TechnologyBaseResponseSchema),
  getTitle: oc
    .route({
      method: 'GET',
      path: '/title',
      tags: ['Title'],
      description: 'Retrival of a single title',
    })
    .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
    .output(TitleFullResponseSchema),
  getTitleSearch: oc
    .route({
      method: 'GET',
      path: '/title/search',
      tags: ['Title'],
      description: 'Pagination over titles',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(TitleBaseResponseSchema),
  postTitleSearch: oc
    .route({
      method: 'POST',
      path: '/title/search',
      tags: ['Title'],
      description: 'Searching titles',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(TitleBaseResponseSchema),
  getTradingCard: oc
    .route({
      method: 'GET',
      path: '/tradingCard',
      tags: ['TradingCard'],
      description: 'Retrival of a single trading card',
    })
    .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
    .output(TradingCardFullResponseSchema),
  getTradingCardSearch: oc
    .route({
      method: 'GET',
      path: '/tradingCard/search',
      tags: ['TradingCard'],
      description: 'Pagination over trading cards',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(TradingCardBaseResponseSchema),
  postTradingCardSearch: oc
    .route({
      method: 'POST',
      path: '/tradingCard/search',
      tags: ['TradingCard'],
      description: 'Searching trading cards',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(TradingCardBaseResponseSchema),
  getTradingCardDeck: oc
    .route({
      method: 'GET',
      path: '/tradingCardDeck',
      tags: ['TradingCardDeck'],
      description: 'Retrival of a single trading card deck',
    })
    .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
    .output(TradingCardDeckFullResponseSchema),
  getTradingCardDeckSearch: oc
    .route({
      method: 'GET',
      path: '/tradingCardDeck/search',
      tags: ['TradingCardDeck'],
      description: 'Pagination over trading card decks',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(TradingCardDeckBaseResponseSchema),
  postTradingCardDeckSearch: oc
    .route({
      method: 'POST',
      path: '/tradingCardDeck/search',
      tags: ['TradingCardDeck'],
      description: 'Searching trading card decks',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(TradingCardDeckBaseResponseSchema),
  getTradingCardSet: oc
    .route({
      method: 'GET',
      path: '/tradingCardSet',
      tags: ['TradingCardSet'],
      description: 'Retrival of a single trading card set',
    })
    .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
    .output(TradingCardSetFullResponseSchema),
  getTradingCardSetSearch: oc
    .route({
      method: 'GET',
      path: '/tradingCardSet/search',
      tags: ['TradingCardSet'],
      description: 'Pagination over trading card sets',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(TradingCardSetBaseResponseSchema),
  postTradingCardSetSearch: oc
    .route({
      method: 'POST',
      path: '/tradingCardSet/search',
      tags: ['TradingCardSet'],
      description: 'Searching trading card sets',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(TradingCardSetBaseResponseSchema),
  getVideoGame: oc
    .route({
      method: 'GET',
      path: '/videoGame',
      tags: ['VideoGame'],
      description: 'Retrival of a single video game',
    })
    .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
    .output(VideoGameFullResponseSchema),
  getVideoGameSearch: oc
    .route({
      method: 'GET',
      path: '/videoGame/search',
      tags: ['VideoGame'],
      description: 'Pagination over video games',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(VideoGameBaseResponseSchema),
  postVideoGameSearch: oc
    .route({
      method: 'POST',
      path: '/videoGame/search',
      tags: ['VideoGame'],
      description: 'Searching video games',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(VideoGameBaseResponseSchema),
  getVideoRelease: oc
    .route({
      method: 'GET',
      path: '/videoRelease',
      tags: ['VideoRelease'],
      description: 'Retrival of a single video release',
    })
    .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
    .output(VideoReleaseFullResponseSchema),
  getVideoReleaseSearch: oc
    .route({
      method: 'GET',
      path: '/videoRelease/search',
      tags: ['VideoRelease'],
      description: 'Pagination over video releases',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(VideoReleaseBaseResponseSchema),
  postVideoReleaseSearch: oc
    .route({
      method: 'POST',
      path: '/videoRelease/search',
      tags: ['VideoRelease'],
      description: 'Searching video releases',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(VideoReleaseBaseResponseSchema),
  getWeapon: oc
    .route({
      method: 'GET',
      path: '/weapon',
      tags: ['Weapon'],
      description: 'Retrival of a single weapon',
    })
    .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
    .output(WeaponFullResponseSchema),
  getWeaponSearch: oc
    .route({
      method: 'GET',
      path: '/weapon/search',
      tags: ['Weapon'],
      description: 'Pagination over weapons',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(WeaponBaseResponseSchema),
  postWeaponSearch: oc
    .route({
      method: 'POST',
      path: '/weapon/search',
      tags: ['Weapon'],
      description: 'Searching weapons',
    })
    .input(
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    )
    .output(WeaponBaseResponseSchema),
}
