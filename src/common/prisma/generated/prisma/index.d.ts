
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model articles
 * 
 */
export type articles = $Result.DefaultSelection<Prisma.$articlesPayload>
/**
 * Model chatgroupmembers
 * 
 */
export type chatgroupmembers = $Result.DefaultSelection<Prisma.$chatgroupmembersPayload>
/**
 * Model chatgroups
 * 
 */
export type chatgroups = $Result.DefaultSelection<Prisma.$chatgroupsPayload>
/**
 * Model chatmessages
 * 
 */
export type chatmessages = $Result.DefaultSelection<Prisma.$chatmessagesPayload>
/**
 * Model chats
 * 
 */
export type chats = $Result.DefaultSelection<Prisma.$chatsPayload>
/**
 * Model permissions
 * 
 */
export type permissions = $Result.DefaultSelection<Prisma.$permissionsPayload>
/**
 * Model rolepermission
 * 
 */
export type rolepermission = $Result.DefaultSelection<Prisma.$rolepermissionPayload>
/**
 * Model roles
 * 
 */
export type roles = $Result.DefaultSelection<Prisma.$rolesPayload>
/**
 * Model table_template
 * 
 */
export type table_template = $Result.DefaultSelection<Prisma.$table_templatePayload>
/**
 * Model tblroles
 * 
 */
export type tblroles = $Result.DefaultSelection<Prisma.$tblrolesPayload>
/**
 * Model users
 * 
 */
export type users = $Result.DefaultSelection<Prisma.$usersPayload>

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Articles
 * const articles = await prisma.articles.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Articles
   * const articles = await prisma.articles.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.articles`: Exposes CRUD operations for the **articles** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Articles
    * const articles = await prisma.articles.findMany()
    * ```
    */
  get articles(): Prisma.articlesDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.chatgroupmembers`: Exposes CRUD operations for the **chatgroupmembers** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Chatgroupmembers
    * const chatgroupmembers = await prisma.chatgroupmembers.findMany()
    * ```
    */
  get chatgroupmembers(): Prisma.chatgroupmembersDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.chatgroups`: Exposes CRUD operations for the **chatgroups** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Chatgroups
    * const chatgroups = await prisma.chatgroups.findMany()
    * ```
    */
  get chatgroups(): Prisma.chatgroupsDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.chatmessages`: Exposes CRUD operations for the **chatmessages** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Chatmessages
    * const chatmessages = await prisma.chatmessages.findMany()
    * ```
    */
  get chatmessages(): Prisma.chatmessagesDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.chats`: Exposes CRUD operations for the **chats** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Chats
    * const chats = await prisma.chats.findMany()
    * ```
    */
  get chats(): Prisma.chatsDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.permissions`: Exposes CRUD operations for the **permissions** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Permissions
    * const permissions = await prisma.permissions.findMany()
    * ```
    */
  get permissions(): Prisma.permissionsDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.rolepermission`: Exposes CRUD operations for the **rolepermission** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Rolepermissions
    * const rolepermissions = await prisma.rolepermission.findMany()
    * ```
    */
  get rolepermission(): Prisma.rolepermissionDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.roles`: Exposes CRUD operations for the **roles** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Roles
    * const roles = await prisma.roles.findMany()
    * ```
    */
  get roles(): Prisma.rolesDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.table_template`: Exposes CRUD operations for the **table_template** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Table_templates
    * const table_templates = await prisma.table_template.findMany()
    * ```
    */
  get table_template(): Prisma.table_templateDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.tblroles`: Exposes CRUD operations for the **tblroles** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Tblroles
    * const tblroles = await prisma.tblroles.findMany()
    * ```
    */
  get tblroles(): Prisma.tblrolesDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.users`: Exposes CRUD operations for the **users** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Users
    * const users = await prisma.users.findMany()
    * ```
    */
  get users(): Prisma.usersDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.17.1
   * Query Engine version: 272a37d34178c2894197e17273bf937f25acdeac
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    articles: 'articles',
    chatgroupmembers: 'chatgroupmembers',
    chatgroups: 'chatgroups',
    chatmessages: 'chatmessages',
    chats: 'chats',
    permissions: 'permissions',
    rolepermission: 'rolepermission',
    roles: 'roles',
    table_template: 'table_template',
    tblroles: 'tblroles',
    users: 'users'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "articles" | "chatgroupmembers" | "chatgroups" | "chatmessages" | "chats" | "permissions" | "rolepermission" | "roles" | "table_template" | "tblroles" | "users"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      articles: {
        payload: Prisma.$articlesPayload<ExtArgs>
        fields: Prisma.articlesFieldRefs
        operations: {
          findUnique: {
            args: Prisma.articlesFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$articlesPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.articlesFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$articlesPayload>
          }
          findFirst: {
            args: Prisma.articlesFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$articlesPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.articlesFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$articlesPayload>
          }
          findMany: {
            args: Prisma.articlesFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$articlesPayload>[]
          }
          create: {
            args: Prisma.articlesCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$articlesPayload>
          }
          createMany: {
            args: Prisma.articlesCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.articlesDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$articlesPayload>
          }
          update: {
            args: Prisma.articlesUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$articlesPayload>
          }
          deleteMany: {
            args: Prisma.articlesDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.articlesUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.articlesUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$articlesPayload>
          }
          aggregate: {
            args: Prisma.ArticlesAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateArticles>
          }
          groupBy: {
            args: Prisma.articlesGroupByArgs<ExtArgs>
            result: $Utils.Optional<ArticlesGroupByOutputType>[]
          }
          count: {
            args: Prisma.articlesCountArgs<ExtArgs>
            result: $Utils.Optional<ArticlesCountAggregateOutputType> | number
          }
        }
      }
      chatgroupmembers: {
        payload: Prisma.$chatgroupmembersPayload<ExtArgs>
        fields: Prisma.chatgroupmembersFieldRefs
        operations: {
          findUnique: {
            args: Prisma.chatgroupmembersFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$chatgroupmembersPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.chatgroupmembersFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$chatgroupmembersPayload>
          }
          findFirst: {
            args: Prisma.chatgroupmembersFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$chatgroupmembersPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.chatgroupmembersFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$chatgroupmembersPayload>
          }
          findMany: {
            args: Prisma.chatgroupmembersFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$chatgroupmembersPayload>[]
          }
          create: {
            args: Prisma.chatgroupmembersCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$chatgroupmembersPayload>
          }
          createMany: {
            args: Prisma.chatgroupmembersCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.chatgroupmembersDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$chatgroupmembersPayload>
          }
          update: {
            args: Prisma.chatgroupmembersUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$chatgroupmembersPayload>
          }
          deleteMany: {
            args: Prisma.chatgroupmembersDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.chatgroupmembersUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.chatgroupmembersUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$chatgroupmembersPayload>
          }
          aggregate: {
            args: Prisma.ChatgroupmembersAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateChatgroupmembers>
          }
          groupBy: {
            args: Prisma.chatgroupmembersGroupByArgs<ExtArgs>
            result: $Utils.Optional<ChatgroupmembersGroupByOutputType>[]
          }
          count: {
            args: Prisma.chatgroupmembersCountArgs<ExtArgs>
            result: $Utils.Optional<ChatgroupmembersCountAggregateOutputType> | number
          }
        }
      }
      chatgroups: {
        payload: Prisma.$chatgroupsPayload<ExtArgs>
        fields: Prisma.chatgroupsFieldRefs
        operations: {
          findUnique: {
            args: Prisma.chatgroupsFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$chatgroupsPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.chatgroupsFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$chatgroupsPayload>
          }
          findFirst: {
            args: Prisma.chatgroupsFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$chatgroupsPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.chatgroupsFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$chatgroupsPayload>
          }
          findMany: {
            args: Prisma.chatgroupsFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$chatgroupsPayload>[]
          }
          create: {
            args: Prisma.chatgroupsCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$chatgroupsPayload>
          }
          createMany: {
            args: Prisma.chatgroupsCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.chatgroupsDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$chatgroupsPayload>
          }
          update: {
            args: Prisma.chatgroupsUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$chatgroupsPayload>
          }
          deleteMany: {
            args: Prisma.chatgroupsDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.chatgroupsUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.chatgroupsUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$chatgroupsPayload>
          }
          aggregate: {
            args: Prisma.ChatgroupsAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateChatgroups>
          }
          groupBy: {
            args: Prisma.chatgroupsGroupByArgs<ExtArgs>
            result: $Utils.Optional<ChatgroupsGroupByOutputType>[]
          }
          count: {
            args: Prisma.chatgroupsCountArgs<ExtArgs>
            result: $Utils.Optional<ChatgroupsCountAggregateOutputType> | number
          }
        }
      }
      chatmessages: {
        payload: Prisma.$chatmessagesPayload<ExtArgs>
        fields: Prisma.chatmessagesFieldRefs
        operations: {
          findUnique: {
            args: Prisma.chatmessagesFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$chatmessagesPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.chatmessagesFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$chatmessagesPayload>
          }
          findFirst: {
            args: Prisma.chatmessagesFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$chatmessagesPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.chatmessagesFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$chatmessagesPayload>
          }
          findMany: {
            args: Prisma.chatmessagesFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$chatmessagesPayload>[]
          }
          create: {
            args: Prisma.chatmessagesCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$chatmessagesPayload>
          }
          createMany: {
            args: Prisma.chatmessagesCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.chatmessagesDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$chatmessagesPayload>
          }
          update: {
            args: Prisma.chatmessagesUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$chatmessagesPayload>
          }
          deleteMany: {
            args: Prisma.chatmessagesDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.chatmessagesUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.chatmessagesUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$chatmessagesPayload>
          }
          aggregate: {
            args: Prisma.ChatmessagesAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateChatmessages>
          }
          groupBy: {
            args: Prisma.chatmessagesGroupByArgs<ExtArgs>
            result: $Utils.Optional<ChatmessagesGroupByOutputType>[]
          }
          count: {
            args: Prisma.chatmessagesCountArgs<ExtArgs>
            result: $Utils.Optional<ChatmessagesCountAggregateOutputType> | number
          }
        }
      }
      chats: {
        payload: Prisma.$chatsPayload<ExtArgs>
        fields: Prisma.chatsFieldRefs
        operations: {
          findUnique: {
            args: Prisma.chatsFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$chatsPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.chatsFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$chatsPayload>
          }
          findFirst: {
            args: Prisma.chatsFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$chatsPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.chatsFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$chatsPayload>
          }
          findMany: {
            args: Prisma.chatsFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$chatsPayload>[]
          }
          create: {
            args: Prisma.chatsCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$chatsPayload>
          }
          createMany: {
            args: Prisma.chatsCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.chatsDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$chatsPayload>
          }
          update: {
            args: Prisma.chatsUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$chatsPayload>
          }
          deleteMany: {
            args: Prisma.chatsDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.chatsUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.chatsUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$chatsPayload>
          }
          aggregate: {
            args: Prisma.ChatsAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateChats>
          }
          groupBy: {
            args: Prisma.chatsGroupByArgs<ExtArgs>
            result: $Utils.Optional<ChatsGroupByOutputType>[]
          }
          count: {
            args: Prisma.chatsCountArgs<ExtArgs>
            result: $Utils.Optional<ChatsCountAggregateOutputType> | number
          }
        }
      }
      permissions: {
        payload: Prisma.$permissionsPayload<ExtArgs>
        fields: Prisma.permissionsFieldRefs
        operations: {
          findUnique: {
            args: Prisma.permissionsFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$permissionsPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.permissionsFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$permissionsPayload>
          }
          findFirst: {
            args: Prisma.permissionsFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$permissionsPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.permissionsFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$permissionsPayload>
          }
          findMany: {
            args: Prisma.permissionsFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$permissionsPayload>[]
          }
          create: {
            args: Prisma.permissionsCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$permissionsPayload>
          }
          createMany: {
            args: Prisma.permissionsCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.permissionsDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$permissionsPayload>
          }
          update: {
            args: Prisma.permissionsUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$permissionsPayload>
          }
          deleteMany: {
            args: Prisma.permissionsDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.permissionsUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.permissionsUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$permissionsPayload>
          }
          aggregate: {
            args: Prisma.PermissionsAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePermissions>
          }
          groupBy: {
            args: Prisma.permissionsGroupByArgs<ExtArgs>
            result: $Utils.Optional<PermissionsGroupByOutputType>[]
          }
          count: {
            args: Prisma.permissionsCountArgs<ExtArgs>
            result: $Utils.Optional<PermissionsCountAggregateOutputType> | number
          }
        }
      }
      rolepermission: {
        payload: Prisma.$rolepermissionPayload<ExtArgs>
        fields: Prisma.rolepermissionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.rolepermissionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$rolepermissionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.rolepermissionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$rolepermissionPayload>
          }
          findFirst: {
            args: Prisma.rolepermissionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$rolepermissionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.rolepermissionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$rolepermissionPayload>
          }
          findMany: {
            args: Prisma.rolepermissionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$rolepermissionPayload>[]
          }
          create: {
            args: Prisma.rolepermissionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$rolepermissionPayload>
          }
          createMany: {
            args: Prisma.rolepermissionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.rolepermissionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$rolepermissionPayload>
          }
          update: {
            args: Prisma.rolepermissionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$rolepermissionPayload>
          }
          deleteMany: {
            args: Prisma.rolepermissionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.rolepermissionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.rolepermissionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$rolepermissionPayload>
          }
          aggregate: {
            args: Prisma.RolepermissionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRolepermission>
          }
          groupBy: {
            args: Prisma.rolepermissionGroupByArgs<ExtArgs>
            result: $Utils.Optional<RolepermissionGroupByOutputType>[]
          }
          count: {
            args: Prisma.rolepermissionCountArgs<ExtArgs>
            result: $Utils.Optional<RolepermissionCountAggregateOutputType> | number
          }
        }
      }
      roles: {
        payload: Prisma.$rolesPayload<ExtArgs>
        fields: Prisma.rolesFieldRefs
        operations: {
          findUnique: {
            args: Prisma.rolesFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$rolesPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.rolesFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$rolesPayload>
          }
          findFirst: {
            args: Prisma.rolesFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$rolesPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.rolesFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$rolesPayload>
          }
          findMany: {
            args: Prisma.rolesFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$rolesPayload>[]
          }
          create: {
            args: Prisma.rolesCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$rolesPayload>
          }
          createMany: {
            args: Prisma.rolesCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.rolesDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$rolesPayload>
          }
          update: {
            args: Prisma.rolesUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$rolesPayload>
          }
          deleteMany: {
            args: Prisma.rolesDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.rolesUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.rolesUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$rolesPayload>
          }
          aggregate: {
            args: Prisma.RolesAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRoles>
          }
          groupBy: {
            args: Prisma.rolesGroupByArgs<ExtArgs>
            result: $Utils.Optional<RolesGroupByOutputType>[]
          }
          count: {
            args: Prisma.rolesCountArgs<ExtArgs>
            result: $Utils.Optional<RolesCountAggregateOutputType> | number
          }
        }
      }
      table_template: {
        payload: Prisma.$table_templatePayload<ExtArgs>
        fields: Prisma.table_templateFieldRefs
        operations: {
          findUnique: {
            args: Prisma.table_templateFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$table_templatePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.table_templateFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$table_templatePayload>
          }
          findFirst: {
            args: Prisma.table_templateFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$table_templatePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.table_templateFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$table_templatePayload>
          }
          findMany: {
            args: Prisma.table_templateFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$table_templatePayload>[]
          }
          create: {
            args: Prisma.table_templateCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$table_templatePayload>
          }
          createMany: {
            args: Prisma.table_templateCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.table_templateDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$table_templatePayload>
          }
          update: {
            args: Prisma.table_templateUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$table_templatePayload>
          }
          deleteMany: {
            args: Prisma.table_templateDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.table_templateUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.table_templateUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$table_templatePayload>
          }
          aggregate: {
            args: Prisma.Table_templateAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTable_template>
          }
          groupBy: {
            args: Prisma.table_templateGroupByArgs<ExtArgs>
            result: $Utils.Optional<Table_templateGroupByOutputType>[]
          }
          count: {
            args: Prisma.table_templateCountArgs<ExtArgs>
            result: $Utils.Optional<Table_templateCountAggregateOutputType> | number
          }
        }
      }
      tblroles: {
        payload: Prisma.$tblrolesPayload<ExtArgs>
        fields: Prisma.tblrolesFieldRefs
        operations: {
          findUnique: {
            args: Prisma.tblrolesFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$tblrolesPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.tblrolesFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$tblrolesPayload>
          }
          findFirst: {
            args: Prisma.tblrolesFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$tblrolesPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.tblrolesFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$tblrolesPayload>
          }
          findMany: {
            args: Prisma.tblrolesFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$tblrolesPayload>[]
          }
          create: {
            args: Prisma.tblrolesCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$tblrolesPayload>
          }
          createMany: {
            args: Prisma.tblrolesCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.tblrolesDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$tblrolesPayload>
          }
          update: {
            args: Prisma.tblrolesUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$tblrolesPayload>
          }
          deleteMany: {
            args: Prisma.tblrolesDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.tblrolesUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.tblrolesUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$tblrolesPayload>
          }
          aggregate: {
            args: Prisma.TblrolesAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTblroles>
          }
          groupBy: {
            args: Prisma.tblrolesGroupByArgs<ExtArgs>
            result: $Utils.Optional<TblrolesGroupByOutputType>[]
          }
          count: {
            args: Prisma.tblrolesCountArgs<ExtArgs>
            result: $Utils.Optional<TblrolesCountAggregateOutputType> | number
          }
        }
      }
      users: {
        payload: Prisma.$usersPayload<ExtArgs>
        fields: Prisma.usersFieldRefs
        operations: {
          findUnique: {
            args: Prisma.usersFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$usersPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.usersFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$usersPayload>
          }
          findFirst: {
            args: Prisma.usersFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$usersPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.usersFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$usersPayload>
          }
          findMany: {
            args: Prisma.usersFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$usersPayload>[]
          }
          create: {
            args: Prisma.usersCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$usersPayload>
          }
          createMany: {
            args: Prisma.usersCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.usersDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$usersPayload>
          }
          update: {
            args: Prisma.usersUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$usersPayload>
          }
          deleteMany: {
            args: Prisma.usersDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.usersUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.usersUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$usersPayload>
          }
          aggregate: {
            args: Prisma.UsersAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUsers>
          }
          groupBy: {
            args: Prisma.usersGroupByArgs<ExtArgs>
            result: $Utils.Optional<UsersGroupByOutputType>[]
          }
          count: {
            args: Prisma.usersCountArgs<ExtArgs>
            result: $Utils.Optional<UsersCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory | null
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    articles?: articlesOmit
    chatgroupmembers?: chatgroupmembersOmit
    chatgroups?: chatgroupsOmit
    chatmessages?: chatmessagesOmit
    chats?: chatsOmit
    permissions?: permissionsOmit
    rolepermission?: rolepermissionOmit
    roles?: rolesOmit
    table_template?: table_templateOmit
    tblroles?: tblrolesOmit
    users?: usersOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type ChatgroupsCountOutputType
   */

  export type ChatgroupsCountOutputType = {
    chatgroupmembers: number
    chatmessages: number
  }

  export type ChatgroupsCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    chatgroupmembers?: boolean | ChatgroupsCountOutputTypeCountChatgroupmembersArgs
    chatmessages?: boolean | ChatgroupsCountOutputTypeCountChatmessagesArgs
  }

  // Custom InputTypes
  /**
   * ChatgroupsCountOutputType without action
   */
  export type ChatgroupsCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ChatgroupsCountOutputType
     */
    select?: ChatgroupsCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ChatgroupsCountOutputType without action
   */
  export type ChatgroupsCountOutputTypeCountChatgroupmembersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: chatgroupmembersWhereInput
  }

  /**
   * ChatgroupsCountOutputType without action
   */
  export type ChatgroupsCountOutputTypeCountChatmessagesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: chatmessagesWhereInput
  }


  /**
   * Count Type PermissionsCountOutputType
   */

  export type PermissionsCountOutputType = {
    rolepermission: number
  }

  export type PermissionsCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    rolepermission?: boolean | PermissionsCountOutputTypeCountRolepermissionArgs
  }

  // Custom InputTypes
  /**
   * PermissionsCountOutputType without action
   */
  export type PermissionsCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PermissionsCountOutputType
     */
    select?: PermissionsCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * PermissionsCountOutputType without action
   */
  export type PermissionsCountOutputTypeCountRolepermissionArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: rolepermissionWhereInput
  }


  /**
   * Count Type RolesCountOutputType
   */

  export type RolesCountOutputType = {
    rolepermission: number
    users: number
  }

  export type RolesCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    rolepermission?: boolean | RolesCountOutputTypeCountRolepermissionArgs
    users?: boolean | RolesCountOutputTypeCountUsersArgs
  }

  // Custom InputTypes
  /**
   * RolesCountOutputType without action
   */
  export type RolesCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RolesCountOutputType
     */
    select?: RolesCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * RolesCountOutputType without action
   */
  export type RolesCountOutputTypeCountRolepermissionArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: rolepermissionWhereInput
  }

  /**
   * RolesCountOutputType without action
   */
  export type RolesCountOutputTypeCountUsersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: usersWhereInput
  }


  /**
   * Count Type UsersCountOutputType
   */

  export type UsersCountOutputType = {
    chatgroupmembers: number
    chatgroups: number
    chatmessages: number
    chats: number
  }

  export type UsersCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    chatgroupmembers?: boolean | UsersCountOutputTypeCountChatgroupmembersArgs
    chatgroups?: boolean | UsersCountOutputTypeCountChatgroupsArgs
    chatmessages?: boolean | UsersCountOutputTypeCountChatmessagesArgs
    chats?: boolean | UsersCountOutputTypeCountChatsArgs
  }

  // Custom InputTypes
  /**
   * UsersCountOutputType without action
   */
  export type UsersCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UsersCountOutputType
     */
    select?: UsersCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UsersCountOutputType without action
   */
  export type UsersCountOutputTypeCountChatgroupmembersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: chatgroupmembersWhereInput
  }

  /**
   * UsersCountOutputType without action
   */
  export type UsersCountOutputTypeCountChatgroupsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: chatgroupsWhereInput
  }

  /**
   * UsersCountOutputType without action
   */
  export type UsersCountOutputTypeCountChatmessagesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: chatmessagesWhereInput
  }

  /**
   * UsersCountOutputType without action
   */
  export type UsersCountOutputTypeCountChatsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: chatsWhereInput
  }


  /**
   * Models
   */

  /**
   * Model articles
   */

  export type AggregateArticles = {
    _count: ArticlesCountAggregateOutputType | null
    _avg: ArticlesAvgAggregateOutputType | null
    _sum: ArticlesSumAggregateOutputType | null
    _min: ArticlesMinAggregateOutputType | null
    _max: ArticlesMaxAggregateOutputType | null
  }

  export type ArticlesAvgAggregateOutputType = {
    id: number | null
    views: number | null
    userId: number | null
    deletedBy: number | null
  }

  export type ArticlesSumAggregateOutputType = {
    id: number | null
    views: number | null
    userId: number | null
    deletedBy: number | null
  }

  export type ArticlesMinAggregateOutputType = {
    id: number | null
    title: string | null
    content: string | null
    imageUrl: string | null
    views: number | null
    userId: number | null
    deletedBy: number | null
    isDeleted: boolean | null
    deletedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ArticlesMaxAggregateOutputType = {
    id: number | null
    title: string | null
    content: string | null
    imageUrl: string | null
    views: number | null
    userId: number | null
    deletedBy: number | null
    isDeleted: boolean | null
    deletedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ArticlesCountAggregateOutputType = {
    id: number
    title: number
    content: number
    imageUrl: number
    views: number
    userId: number
    deletedBy: number
    isDeleted: number
    deletedAt: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ArticlesAvgAggregateInputType = {
    id?: true
    views?: true
    userId?: true
    deletedBy?: true
  }

  export type ArticlesSumAggregateInputType = {
    id?: true
    views?: true
    userId?: true
    deletedBy?: true
  }

  export type ArticlesMinAggregateInputType = {
    id?: true
    title?: true
    content?: true
    imageUrl?: true
    views?: true
    userId?: true
    deletedBy?: true
    isDeleted?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ArticlesMaxAggregateInputType = {
    id?: true
    title?: true
    content?: true
    imageUrl?: true
    views?: true
    userId?: true
    deletedBy?: true
    isDeleted?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ArticlesCountAggregateInputType = {
    id?: true
    title?: true
    content?: true
    imageUrl?: true
    views?: true
    userId?: true
    deletedBy?: true
    isDeleted?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ArticlesAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which articles to aggregate.
     */
    where?: articlesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of articles to fetch.
     */
    orderBy?: articlesOrderByWithRelationInput | articlesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: articlesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` articles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` articles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned articles
    **/
    _count?: true | ArticlesCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ArticlesAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ArticlesSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ArticlesMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ArticlesMaxAggregateInputType
  }

  export type GetArticlesAggregateType<T extends ArticlesAggregateArgs> = {
        [P in keyof T & keyof AggregateArticles]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateArticles[P]>
      : GetScalarType<T[P], AggregateArticles[P]>
  }




  export type articlesGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: articlesWhereInput
    orderBy?: articlesOrderByWithAggregationInput | articlesOrderByWithAggregationInput[]
    by: ArticlesScalarFieldEnum[] | ArticlesScalarFieldEnum
    having?: articlesScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ArticlesCountAggregateInputType | true
    _avg?: ArticlesAvgAggregateInputType
    _sum?: ArticlesSumAggregateInputType
    _min?: ArticlesMinAggregateInputType
    _max?: ArticlesMaxAggregateInputType
  }

  export type ArticlesGroupByOutputType = {
    id: number
    title: string | null
    content: string | null
    imageUrl: string | null
    views: number
    userId: number
    deletedBy: number
    isDeleted: boolean
    deletedAt: Date | null
    createdAt: Date
    updatedAt: Date
    _count: ArticlesCountAggregateOutputType | null
    _avg: ArticlesAvgAggregateOutputType | null
    _sum: ArticlesSumAggregateOutputType | null
    _min: ArticlesMinAggregateOutputType | null
    _max: ArticlesMaxAggregateOutputType | null
  }

  type GetArticlesGroupByPayload<T extends articlesGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ArticlesGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ArticlesGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ArticlesGroupByOutputType[P]>
            : GetScalarType<T[P], ArticlesGroupByOutputType[P]>
        }
      >
    >


  export type articlesSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    content?: boolean
    imageUrl?: boolean
    views?: boolean
    userId?: boolean
    deletedBy?: boolean
    isDeleted?: boolean
    deletedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["articles"]>



  export type articlesSelectScalar = {
    id?: boolean
    title?: boolean
    content?: boolean
    imageUrl?: boolean
    views?: boolean
    userId?: boolean
    deletedBy?: boolean
    isDeleted?: boolean
    deletedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type articlesOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "title" | "content" | "imageUrl" | "views" | "userId" | "deletedBy" | "isDeleted" | "deletedAt" | "createdAt" | "updatedAt", ExtArgs["result"]["articles"]>

  export type $articlesPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "articles"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      title: string | null
      content: string | null
      imageUrl: string | null
      views: number
      userId: number
      deletedBy: number
      isDeleted: boolean
      deletedAt: Date | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["articles"]>
    composites: {}
  }

  type articlesGetPayload<S extends boolean | null | undefined | articlesDefaultArgs> = $Result.GetResult<Prisma.$articlesPayload, S>

  type articlesCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<articlesFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ArticlesCountAggregateInputType | true
    }

  export interface articlesDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['articles'], meta: { name: 'articles' } }
    /**
     * Find zero or one Articles that matches the filter.
     * @param {articlesFindUniqueArgs} args - Arguments to find a Articles
     * @example
     * // Get one Articles
     * const articles = await prisma.articles.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends articlesFindUniqueArgs>(args: SelectSubset<T, articlesFindUniqueArgs<ExtArgs>>): Prisma__articlesClient<$Result.GetResult<Prisma.$articlesPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Articles that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {articlesFindUniqueOrThrowArgs} args - Arguments to find a Articles
     * @example
     * // Get one Articles
     * const articles = await prisma.articles.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends articlesFindUniqueOrThrowArgs>(args: SelectSubset<T, articlesFindUniqueOrThrowArgs<ExtArgs>>): Prisma__articlesClient<$Result.GetResult<Prisma.$articlesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Articles that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {articlesFindFirstArgs} args - Arguments to find a Articles
     * @example
     * // Get one Articles
     * const articles = await prisma.articles.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends articlesFindFirstArgs>(args?: SelectSubset<T, articlesFindFirstArgs<ExtArgs>>): Prisma__articlesClient<$Result.GetResult<Prisma.$articlesPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Articles that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {articlesFindFirstOrThrowArgs} args - Arguments to find a Articles
     * @example
     * // Get one Articles
     * const articles = await prisma.articles.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends articlesFindFirstOrThrowArgs>(args?: SelectSubset<T, articlesFindFirstOrThrowArgs<ExtArgs>>): Prisma__articlesClient<$Result.GetResult<Prisma.$articlesPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Articles that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {articlesFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Articles
     * const articles = await prisma.articles.findMany()
     * 
     * // Get first 10 Articles
     * const articles = await prisma.articles.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const articlesWithIdOnly = await prisma.articles.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends articlesFindManyArgs>(args?: SelectSubset<T, articlesFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$articlesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Articles.
     * @param {articlesCreateArgs} args - Arguments to create a Articles.
     * @example
     * // Create one Articles
     * const Articles = await prisma.articles.create({
     *   data: {
     *     // ... data to create a Articles
     *   }
     * })
     * 
     */
    create<T extends articlesCreateArgs>(args: SelectSubset<T, articlesCreateArgs<ExtArgs>>): Prisma__articlesClient<$Result.GetResult<Prisma.$articlesPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Articles.
     * @param {articlesCreateManyArgs} args - Arguments to create many Articles.
     * @example
     * // Create many Articles
     * const articles = await prisma.articles.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends articlesCreateManyArgs>(args?: SelectSubset<T, articlesCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Articles.
     * @param {articlesDeleteArgs} args - Arguments to delete one Articles.
     * @example
     * // Delete one Articles
     * const Articles = await prisma.articles.delete({
     *   where: {
     *     // ... filter to delete one Articles
     *   }
     * })
     * 
     */
    delete<T extends articlesDeleteArgs>(args: SelectSubset<T, articlesDeleteArgs<ExtArgs>>): Prisma__articlesClient<$Result.GetResult<Prisma.$articlesPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Articles.
     * @param {articlesUpdateArgs} args - Arguments to update one Articles.
     * @example
     * // Update one Articles
     * const articles = await prisma.articles.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends articlesUpdateArgs>(args: SelectSubset<T, articlesUpdateArgs<ExtArgs>>): Prisma__articlesClient<$Result.GetResult<Prisma.$articlesPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Articles.
     * @param {articlesDeleteManyArgs} args - Arguments to filter Articles to delete.
     * @example
     * // Delete a few Articles
     * const { count } = await prisma.articles.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends articlesDeleteManyArgs>(args?: SelectSubset<T, articlesDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Articles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {articlesUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Articles
     * const articles = await prisma.articles.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends articlesUpdateManyArgs>(args: SelectSubset<T, articlesUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Articles.
     * @param {articlesUpsertArgs} args - Arguments to update or create a Articles.
     * @example
     * // Update or create a Articles
     * const articles = await prisma.articles.upsert({
     *   create: {
     *     // ... data to create a Articles
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Articles we want to update
     *   }
     * })
     */
    upsert<T extends articlesUpsertArgs>(args: SelectSubset<T, articlesUpsertArgs<ExtArgs>>): Prisma__articlesClient<$Result.GetResult<Prisma.$articlesPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Articles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {articlesCountArgs} args - Arguments to filter Articles to count.
     * @example
     * // Count the number of Articles
     * const count = await prisma.articles.count({
     *   where: {
     *     // ... the filter for the Articles we want to count
     *   }
     * })
    **/
    count<T extends articlesCountArgs>(
      args?: Subset<T, articlesCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ArticlesCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Articles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ArticlesAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ArticlesAggregateArgs>(args: Subset<T, ArticlesAggregateArgs>): Prisma.PrismaPromise<GetArticlesAggregateType<T>>

    /**
     * Group by Articles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {articlesGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends articlesGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: articlesGroupByArgs['orderBy'] }
        : { orderBy?: articlesGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, articlesGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetArticlesGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the articles model
   */
  readonly fields: articlesFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for articles.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__articlesClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the articles model
   */
  interface articlesFieldRefs {
    readonly id: FieldRef<"articles", 'Int'>
    readonly title: FieldRef<"articles", 'String'>
    readonly content: FieldRef<"articles", 'String'>
    readonly imageUrl: FieldRef<"articles", 'String'>
    readonly views: FieldRef<"articles", 'Int'>
    readonly userId: FieldRef<"articles", 'Int'>
    readonly deletedBy: FieldRef<"articles", 'Int'>
    readonly isDeleted: FieldRef<"articles", 'Boolean'>
    readonly deletedAt: FieldRef<"articles", 'DateTime'>
    readonly createdAt: FieldRef<"articles", 'DateTime'>
    readonly updatedAt: FieldRef<"articles", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * articles findUnique
   */
  export type articlesFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the articles
     */
    select?: articlesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the articles
     */
    omit?: articlesOmit<ExtArgs> | null
    /**
     * Filter, which articles to fetch.
     */
    where: articlesWhereUniqueInput
  }

  /**
   * articles findUniqueOrThrow
   */
  export type articlesFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the articles
     */
    select?: articlesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the articles
     */
    omit?: articlesOmit<ExtArgs> | null
    /**
     * Filter, which articles to fetch.
     */
    where: articlesWhereUniqueInput
  }

  /**
   * articles findFirst
   */
  export type articlesFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the articles
     */
    select?: articlesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the articles
     */
    omit?: articlesOmit<ExtArgs> | null
    /**
     * Filter, which articles to fetch.
     */
    where?: articlesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of articles to fetch.
     */
    orderBy?: articlesOrderByWithRelationInput | articlesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for articles.
     */
    cursor?: articlesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` articles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` articles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of articles.
     */
    distinct?: ArticlesScalarFieldEnum | ArticlesScalarFieldEnum[]
  }

  /**
   * articles findFirstOrThrow
   */
  export type articlesFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the articles
     */
    select?: articlesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the articles
     */
    omit?: articlesOmit<ExtArgs> | null
    /**
     * Filter, which articles to fetch.
     */
    where?: articlesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of articles to fetch.
     */
    orderBy?: articlesOrderByWithRelationInput | articlesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for articles.
     */
    cursor?: articlesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` articles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` articles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of articles.
     */
    distinct?: ArticlesScalarFieldEnum | ArticlesScalarFieldEnum[]
  }

  /**
   * articles findMany
   */
  export type articlesFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the articles
     */
    select?: articlesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the articles
     */
    omit?: articlesOmit<ExtArgs> | null
    /**
     * Filter, which articles to fetch.
     */
    where?: articlesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of articles to fetch.
     */
    orderBy?: articlesOrderByWithRelationInput | articlesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing articles.
     */
    cursor?: articlesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` articles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` articles.
     */
    skip?: number
    distinct?: ArticlesScalarFieldEnum | ArticlesScalarFieldEnum[]
  }

  /**
   * articles create
   */
  export type articlesCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the articles
     */
    select?: articlesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the articles
     */
    omit?: articlesOmit<ExtArgs> | null
    /**
     * The data needed to create a articles.
     */
    data: XOR<articlesCreateInput, articlesUncheckedCreateInput>
  }

  /**
   * articles createMany
   */
  export type articlesCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many articles.
     */
    data: articlesCreateManyInput | articlesCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * articles update
   */
  export type articlesUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the articles
     */
    select?: articlesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the articles
     */
    omit?: articlesOmit<ExtArgs> | null
    /**
     * The data needed to update a articles.
     */
    data: XOR<articlesUpdateInput, articlesUncheckedUpdateInput>
    /**
     * Choose, which articles to update.
     */
    where: articlesWhereUniqueInput
  }

  /**
   * articles updateMany
   */
  export type articlesUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update articles.
     */
    data: XOR<articlesUpdateManyMutationInput, articlesUncheckedUpdateManyInput>
    /**
     * Filter which articles to update
     */
    where?: articlesWhereInput
    /**
     * Limit how many articles to update.
     */
    limit?: number
  }

  /**
   * articles upsert
   */
  export type articlesUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the articles
     */
    select?: articlesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the articles
     */
    omit?: articlesOmit<ExtArgs> | null
    /**
     * The filter to search for the articles to update in case it exists.
     */
    where: articlesWhereUniqueInput
    /**
     * In case the articles found by the `where` argument doesn't exist, create a new articles with this data.
     */
    create: XOR<articlesCreateInput, articlesUncheckedCreateInput>
    /**
     * In case the articles was found with the provided `where` argument, update it with this data.
     */
    update: XOR<articlesUpdateInput, articlesUncheckedUpdateInput>
  }

  /**
   * articles delete
   */
  export type articlesDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the articles
     */
    select?: articlesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the articles
     */
    omit?: articlesOmit<ExtArgs> | null
    /**
     * Filter which articles to delete.
     */
    where: articlesWhereUniqueInput
  }

  /**
   * articles deleteMany
   */
  export type articlesDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which articles to delete
     */
    where?: articlesWhereInput
    /**
     * Limit how many articles to delete.
     */
    limit?: number
  }

  /**
   * articles without action
   */
  export type articlesDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the articles
     */
    select?: articlesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the articles
     */
    omit?: articlesOmit<ExtArgs> | null
  }


  /**
   * Model chatgroupmembers
   */

  export type AggregateChatgroupmembers = {
    _count: ChatgroupmembersCountAggregateOutputType | null
    _avg: ChatgroupmembersAvgAggregateOutputType | null
    _sum: ChatgroupmembersSumAggregateOutputType | null
    _min: ChatgroupmembersMinAggregateOutputType | null
    _max: ChatgroupmembersMaxAggregateOutputType | null
  }

  export type ChatgroupmembersAvgAggregateOutputType = {
    id: number | null
    userId: number | null
    chatGroupId: number | null
    deletedBy: number | null
  }

  export type ChatgroupmembersSumAggregateOutputType = {
    id: number | null
    userId: number | null
    chatGroupId: number | null
    deletedBy: number | null
  }

  export type ChatgroupmembersMinAggregateOutputType = {
    id: number | null
    userId: number | null
    chatGroupId: number | null
    deletedBy: number | null
    isDeleted: boolean | null
    deletedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ChatgroupmembersMaxAggregateOutputType = {
    id: number | null
    userId: number | null
    chatGroupId: number | null
    deletedBy: number | null
    isDeleted: boolean | null
    deletedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ChatgroupmembersCountAggregateOutputType = {
    id: number
    userId: number
    chatGroupId: number
    deletedBy: number
    isDeleted: number
    deletedAt: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ChatgroupmembersAvgAggregateInputType = {
    id?: true
    userId?: true
    chatGroupId?: true
    deletedBy?: true
  }

  export type ChatgroupmembersSumAggregateInputType = {
    id?: true
    userId?: true
    chatGroupId?: true
    deletedBy?: true
  }

  export type ChatgroupmembersMinAggregateInputType = {
    id?: true
    userId?: true
    chatGroupId?: true
    deletedBy?: true
    isDeleted?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ChatgroupmembersMaxAggregateInputType = {
    id?: true
    userId?: true
    chatGroupId?: true
    deletedBy?: true
    isDeleted?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ChatgroupmembersCountAggregateInputType = {
    id?: true
    userId?: true
    chatGroupId?: true
    deletedBy?: true
    isDeleted?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ChatgroupmembersAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which chatgroupmembers to aggregate.
     */
    where?: chatgroupmembersWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of chatgroupmembers to fetch.
     */
    orderBy?: chatgroupmembersOrderByWithRelationInput | chatgroupmembersOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: chatgroupmembersWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` chatgroupmembers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` chatgroupmembers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned chatgroupmembers
    **/
    _count?: true | ChatgroupmembersCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ChatgroupmembersAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ChatgroupmembersSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ChatgroupmembersMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ChatgroupmembersMaxAggregateInputType
  }

  export type GetChatgroupmembersAggregateType<T extends ChatgroupmembersAggregateArgs> = {
        [P in keyof T & keyof AggregateChatgroupmembers]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateChatgroupmembers[P]>
      : GetScalarType<T[P], AggregateChatgroupmembers[P]>
  }




  export type chatgroupmembersGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: chatgroupmembersWhereInput
    orderBy?: chatgroupmembersOrderByWithAggregationInput | chatgroupmembersOrderByWithAggregationInput[]
    by: ChatgroupmembersScalarFieldEnum[] | ChatgroupmembersScalarFieldEnum
    having?: chatgroupmembersScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ChatgroupmembersCountAggregateInputType | true
    _avg?: ChatgroupmembersAvgAggregateInputType
    _sum?: ChatgroupmembersSumAggregateInputType
    _min?: ChatgroupmembersMinAggregateInputType
    _max?: ChatgroupmembersMaxAggregateInputType
  }

  export type ChatgroupmembersGroupByOutputType = {
    id: number
    userId: number | null
    chatGroupId: number | null
    deletedBy: number
    isDeleted: boolean
    deletedAt: Date | null
    createdAt: Date
    updatedAt: Date
    _count: ChatgroupmembersCountAggregateOutputType | null
    _avg: ChatgroupmembersAvgAggregateOutputType | null
    _sum: ChatgroupmembersSumAggregateOutputType | null
    _min: ChatgroupmembersMinAggregateOutputType | null
    _max: ChatgroupmembersMaxAggregateOutputType | null
  }

  type GetChatgroupmembersGroupByPayload<T extends chatgroupmembersGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ChatgroupmembersGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ChatgroupmembersGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ChatgroupmembersGroupByOutputType[P]>
            : GetScalarType<T[P], ChatgroupmembersGroupByOutputType[P]>
        }
      >
    >


  export type chatgroupmembersSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    chatGroupId?: boolean
    deletedBy?: boolean
    isDeleted?: boolean
    deletedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    users?: boolean | chatgroupmembers$usersArgs<ExtArgs>
    chatgroups?: boolean | chatgroupmembers$chatgroupsArgs<ExtArgs>
  }, ExtArgs["result"]["chatgroupmembers"]>



  export type chatgroupmembersSelectScalar = {
    id?: boolean
    userId?: boolean
    chatGroupId?: boolean
    deletedBy?: boolean
    isDeleted?: boolean
    deletedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type chatgroupmembersOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userId" | "chatGroupId" | "deletedBy" | "isDeleted" | "deletedAt" | "createdAt" | "updatedAt", ExtArgs["result"]["chatgroupmembers"]>
  export type chatgroupmembersInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    users?: boolean | chatgroupmembers$usersArgs<ExtArgs>
    chatgroups?: boolean | chatgroupmembers$chatgroupsArgs<ExtArgs>
  }

  export type $chatgroupmembersPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "chatgroupmembers"
    objects: {
      users: Prisma.$usersPayload<ExtArgs> | null
      chatgroups: Prisma.$chatgroupsPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      userId: number | null
      chatGroupId: number | null
      deletedBy: number
      isDeleted: boolean
      deletedAt: Date | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["chatgroupmembers"]>
    composites: {}
  }

  type chatgroupmembersGetPayload<S extends boolean | null | undefined | chatgroupmembersDefaultArgs> = $Result.GetResult<Prisma.$chatgroupmembersPayload, S>

  type chatgroupmembersCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<chatgroupmembersFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ChatgroupmembersCountAggregateInputType | true
    }

  export interface chatgroupmembersDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['chatgroupmembers'], meta: { name: 'chatgroupmembers' } }
    /**
     * Find zero or one Chatgroupmembers that matches the filter.
     * @param {chatgroupmembersFindUniqueArgs} args - Arguments to find a Chatgroupmembers
     * @example
     * // Get one Chatgroupmembers
     * const chatgroupmembers = await prisma.chatgroupmembers.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends chatgroupmembersFindUniqueArgs>(args: SelectSubset<T, chatgroupmembersFindUniqueArgs<ExtArgs>>): Prisma__chatgroupmembersClient<$Result.GetResult<Prisma.$chatgroupmembersPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Chatgroupmembers that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {chatgroupmembersFindUniqueOrThrowArgs} args - Arguments to find a Chatgroupmembers
     * @example
     * // Get one Chatgroupmembers
     * const chatgroupmembers = await prisma.chatgroupmembers.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends chatgroupmembersFindUniqueOrThrowArgs>(args: SelectSubset<T, chatgroupmembersFindUniqueOrThrowArgs<ExtArgs>>): Prisma__chatgroupmembersClient<$Result.GetResult<Prisma.$chatgroupmembersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Chatgroupmembers that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {chatgroupmembersFindFirstArgs} args - Arguments to find a Chatgroupmembers
     * @example
     * // Get one Chatgroupmembers
     * const chatgroupmembers = await prisma.chatgroupmembers.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends chatgroupmembersFindFirstArgs>(args?: SelectSubset<T, chatgroupmembersFindFirstArgs<ExtArgs>>): Prisma__chatgroupmembersClient<$Result.GetResult<Prisma.$chatgroupmembersPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Chatgroupmembers that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {chatgroupmembersFindFirstOrThrowArgs} args - Arguments to find a Chatgroupmembers
     * @example
     * // Get one Chatgroupmembers
     * const chatgroupmembers = await prisma.chatgroupmembers.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends chatgroupmembersFindFirstOrThrowArgs>(args?: SelectSubset<T, chatgroupmembersFindFirstOrThrowArgs<ExtArgs>>): Prisma__chatgroupmembersClient<$Result.GetResult<Prisma.$chatgroupmembersPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Chatgroupmembers that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {chatgroupmembersFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Chatgroupmembers
     * const chatgroupmembers = await prisma.chatgroupmembers.findMany()
     * 
     * // Get first 10 Chatgroupmembers
     * const chatgroupmembers = await prisma.chatgroupmembers.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const chatgroupmembersWithIdOnly = await prisma.chatgroupmembers.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends chatgroupmembersFindManyArgs>(args?: SelectSubset<T, chatgroupmembersFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$chatgroupmembersPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Chatgroupmembers.
     * @param {chatgroupmembersCreateArgs} args - Arguments to create a Chatgroupmembers.
     * @example
     * // Create one Chatgroupmembers
     * const Chatgroupmembers = await prisma.chatgroupmembers.create({
     *   data: {
     *     // ... data to create a Chatgroupmembers
     *   }
     * })
     * 
     */
    create<T extends chatgroupmembersCreateArgs>(args: SelectSubset<T, chatgroupmembersCreateArgs<ExtArgs>>): Prisma__chatgroupmembersClient<$Result.GetResult<Prisma.$chatgroupmembersPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Chatgroupmembers.
     * @param {chatgroupmembersCreateManyArgs} args - Arguments to create many Chatgroupmembers.
     * @example
     * // Create many Chatgroupmembers
     * const chatgroupmembers = await prisma.chatgroupmembers.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends chatgroupmembersCreateManyArgs>(args?: SelectSubset<T, chatgroupmembersCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Chatgroupmembers.
     * @param {chatgroupmembersDeleteArgs} args - Arguments to delete one Chatgroupmembers.
     * @example
     * // Delete one Chatgroupmembers
     * const Chatgroupmembers = await prisma.chatgroupmembers.delete({
     *   where: {
     *     // ... filter to delete one Chatgroupmembers
     *   }
     * })
     * 
     */
    delete<T extends chatgroupmembersDeleteArgs>(args: SelectSubset<T, chatgroupmembersDeleteArgs<ExtArgs>>): Prisma__chatgroupmembersClient<$Result.GetResult<Prisma.$chatgroupmembersPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Chatgroupmembers.
     * @param {chatgroupmembersUpdateArgs} args - Arguments to update one Chatgroupmembers.
     * @example
     * // Update one Chatgroupmembers
     * const chatgroupmembers = await prisma.chatgroupmembers.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends chatgroupmembersUpdateArgs>(args: SelectSubset<T, chatgroupmembersUpdateArgs<ExtArgs>>): Prisma__chatgroupmembersClient<$Result.GetResult<Prisma.$chatgroupmembersPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Chatgroupmembers.
     * @param {chatgroupmembersDeleteManyArgs} args - Arguments to filter Chatgroupmembers to delete.
     * @example
     * // Delete a few Chatgroupmembers
     * const { count } = await prisma.chatgroupmembers.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends chatgroupmembersDeleteManyArgs>(args?: SelectSubset<T, chatgroupmembersDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Chatgroupmembers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {chatgroupmembersUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Chatgroupmembers
     * const chatgroupmembers = await prisma.chatgroupmembers.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends chatgroupmembersUpdateManyArgs>(args: SelectSubset<T, chatgroupmembersUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Chatgroupmembers.
     * @param {chatgroupmembersUpsertArgs} args - Arguments to update or create a Chatgroupmembers.
     * @example
     * // Update or create a Chatgroupmembers
     * const chatgroupmembers = await prisma.chatgroupmembers.upsert({
     *   create: {
     *     // ... data to create a Chatgroupmembers
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Chatgroupmembers we want to update
     *   }
     * })
     */
    upsert<T extends chatgroupmembersUpsertArgs>(args: SelectSubset<T, chatgroupmembersUpsertArgs<ExtArgs>>): Prisma__chatgroupmembersClient<$Result.GetResult<Prisma.$chatgroupmembersPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Chatgroupmembers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {chatgroupmembersCountArgs} args - Arguments to filter Chatgroupmembers to count.
     * @example
     * // Count the number of Chatgroupmembers
     * const count = await prisma.chatgroupmembers.count({
     *   where: {
     *     // ... the filter for the Chatgroupmembers we want to count
     *   }
     * })
    **/
    count<T extends chatgroupmembersCountArgs>(
      args?: Subset<T, chatgroupmembersCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ChatgroupmembersCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Chatgroupmembers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ChatgroupmembersAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ChatgroupmembersAggregateArgs>(args: Subset<T, ChatgroupmembersAggregateArgs>): Prisma.PrismaPromise<GetChatgroupmembersAggregateType<T>>

    /**
     * Group by Chatgroupmembers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {chatgroupmembersGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends chatgroupmembersGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: chatgroupmembersGroupByArgs['orderBy'] }
        : { orderBy?: chatgroupmembersGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, chatgroupmembersGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetChatgroupmembersGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the chatgroupmembers model
   */
  readonly fields: chatgroupmembersFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for chatgroupmembers.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__chatgroupmembersClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    users<T extends chatgroupmembers$usersArgs<ExtArgs> = {}>(args?: Subset<T, chatgroupmembers$usersArgs<ExtArgs>>): Prisma__usersClient<$Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    chatgroups<T extends chatgroupmembers$chatgroupsArgs<ExtArgs> = {}>(args?: Subset<T, chatgroupmembers$chatgroupsArgs<ExtArgs>>): Prisma__chatgroupsClient<$Result.GetResult<Prisma.$chatgroupsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the chatgroupmembers model
   */
  interface chatgroupmembersFieldRefs {
    readonly id: FieldRef<"chatgroupmembers", 'Int'>
    readonly userId: FieldRef<"chatgroupmembers", 'Int'>
    readonly chatGroupId: FieldRef<"chatgroupmembers", 'Int'>
    readonly deletedBy: FieldRef<"chatgroupmembers", 'Int'>
    readonly isDeleted: FieldRef<"chatgroupmembers", 'Boolean'>
    readonly deletedAt: FieldRef<"chatgroupmembers", 'DateTime'>
    readonly createdAt: FieldRef<"chatgroupmembers", 'DateTime'>
    readonly updatedAt: FieldRef<"chatgroupmembers", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * chatgroupmembers findUnique
   */
  export type chatgroupmembersFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the chatgroupmembers
     */
    select?: chatgroupmembersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the chatgroupmembers
     */
    omit?: chatgroupmembersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: chatgroupmembersInclude<ExtArgs> | null
    /**
     * Filter, which chatgroupmembers to fetch.
     */
    where: chatgroupmembersWhereUniqueInput
  }

  /**
   * chatgroupmembers findUniqueOrThrow
   */
  export type chatgroupmembersFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the chatgroupmembers
     */
    select?: chatgroupmembersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the chatgroupmembers
     */
    omit?: chatgroupmembersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: chatgroupmembersInclude<ExtArgs> | null
    /**
     * Filter, which chatgroupmembers to fetch.
     */
    where: chatgroupmembersWhereUniqueInput
  }

  /**
   * chatgroupmembers findFirst
   */
  export type chatgroupmembersFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the chatgroupmembers
     */
    select?: chatgroupmembersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the chatgroupmembers
     */
    omit?: chatgroupmembersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: chatgroupmembersInclude<ExtArgs> | null
    /**
     * Filter, which chatgroupmembers to fetch.
     */
    where?: chatgroupmembersWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of chatgroupmembers to fetch.
     */
    orderBy?: chatgroupmembersOrderByWithRelationInput | chatgroupmembersOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for chatgroupmembers.
     */
    cursor?: chatgroupmembersWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` chatgroupmembers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` chatgroupmembers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of chatgroupmembers.
     */
    distinct?: ChatgroupmembersScalarFieldEnum | ChatgroupmembersScalarFieldEnum[]
  }

  /**
   * chatgroupmembers findFirstOrThrow
   */
  export type chatgroupmembersFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the chatgroupmembers
     */
    select?: chatgroupmembersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the chatgroupmembers
     */
    omit?: chatgroupmembersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: chatgroupmembersInclude<ExtArgs> | null
    /**
     * Filter, which chatgroupmembers to fetch.
     */
    where?: chatgroupmembersWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of chatgroupmembers to fetch.
     */
    orderBy?: chatgroupmembersOrderByWithRelationInput | chatgroupmembersOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for chatgroupmembers.
     */
    cursor?: chatgroupmembersWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` chatgroupmembers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` chatgroupmembers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of chatgroupmembers.
     */
    distinct?: ChatgroupmembersScalarFieldEnum | ChatgroupmembersScalarFieldEnum[]
  }

  /**
   * chatgroupmembers findMany
   */
  export type chatgroupmembersFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the chatgroupmembers
     */
    select?: chatgroupmembersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the chatgroupmembers
     */
    omit?: chatgroupmembersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: chatgroupmembersInclude<ExtArgs> | null
    /**
     * Filter, which chatgroupmembers to fetch.
     */
    where?: chatgroupmembersWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of chatgroupmembers to fetch.
     */
    orderBy?: chatgroupmembersOrderByWithRelationInput | chatgroupmembersOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing chatgroupmembers.
     */
    cursor?: chatgroupmembersWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` chatgroupmembers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` chatgroupmembers.
     */
    skip?: number
    distinct?: ChatgroupmembersScalarFieldEnum | ChatgroupmembersScalarFieldEnum[]
  }

  /**
   * chatgroupmembers create
   */
  export type chatgroupmembersCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the chatgroupmembers
     */
    select?: chatgroupmembersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the chatgroupmembers
     */
    omit?: chatgroupmembersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: chatgroupmembersInclude<ExtArgs> | null
    /**
     * The data needed to create a chatgroupmembers.
     */
    data?: XOR<chatgroupmembersCreateInput, chatgroupmembersUncheckedCreateInput>
  }

  /**
   * chatgroupmembers createMany
   */
  export type chatgroupmembersCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many chatgroupmembers.
     */
    data: chatgroupmembersCreateManyInput | chatgroupmembersCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * chatgroupmembers update
   */
  export type chatgroupmembersUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the chatgroupmembers
     */
    select?: chatgroupmembersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the chatgroupmembers
     */
    omit?: chatgroupmembersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: chatgroupmembersInclude<ExtArgs> | null
    /**
     * The data needed to update a chatgroupmembers.
     */
    data: XOR<chatgroupmembersUpdateInput, chatgroupmembersUncheckedUpdateInput>
    /**
     * Choose, which chatgroupmembers to update.
     */
    where: chatgroupmembersWhereUniqueInput
  }

  /**
   * chatgroupmembers updateMany
   */
  export type chatgroupmembersUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update chatgroupmembers.
     */
    data: XOR<chatgroupmembersUpdateManyMutationInput, chatgroupmembersUncheckedUpdateManyInput>
    /**
     * Filter which chatgroupmembers to update
     */
    where?: chatgroupmembersWhereInput
    /**
     * Limit how many chatgroupmembers to update.
     */
    limit?: number
  }

  /**
   * chatgroupmembers upsert
   */
  export type chatgroupmembersUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the chatgroupmembers
     */
    select?: chatgroupmembersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the chatgroupmembers
     */
    omit?: chatgroupmembersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: chatgroupmembersInclude<ExtArgs> | null
    /**
     * The filter to search for the chatgroupmembers to update in case it exists.
     */
    where: chatgroupmembersWhereUniqueInput
    /**
     * In case the chatgroupmembers found by the `where` argument doesn't exist, create a new chatgroupmembers with this data.
     */
    create: XOR<chatgroupmembersCreateInput, chatgroupmembersUncheckedCreateInput>
    /**
     * In case the chatgroupmembers was found with the provided `where` argument, update it with this data.
     */
    update: XOR<chatgroupmembersUpdateInput, chatgroupmembersUncheckedUpdateInput>
  }

  /**
   * chatgroupmembers delete
   */
  export type chatgroupmembersDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the chatgroupmembers
     */
    select?: chatgroupmembersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the chatgroupmembers
     */
    omit?: chatgroupmembersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: chatgroupmembersInclude<ExtArgs> | null
    /**
     * Filter which chatgroupmembers to delete.
     */
    where: chatgroupmembersWhereUniqueInput
  }

  /**
   * chatgroupmembers deleteMany
   */
  export type chatgroupmembersDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which chatgroupmembers to delete
     */
    where?: chatgroupmembersWhereInput
    /**
     * Limit how many chatgroupmembers to delete.
     */
    limit?: number
  }

  /**
   * chatgroupmembers.users
   */
  export type chatgroupmembers$usersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the users
     */
    select?: usersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the users
     */
    omit?: usersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: usersInclude<ExtArgs> | null
    where?: usersWhereInput
  }

  /**
   * chatgroupmembers.chatgroups
   */
  export type chatgroupmembers$chatgroupsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the chatgroups
     */
    select?: chatgroupsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the chatgroups
     */
    omit?: chatgroupsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: chatgroupsInclude<ExtArgs> | null
    where?: chatgroupsWhereInput
  }

  /**
   * chatgroupmembers without action
   */
  export type chatgroupmembersDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the chatgroupmembers
     */
    select?: chatgroupmembersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the chatgroupmembers
     */
    omit?: chatgroupmembersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: chatgroupmembersInclude<ExtArgs> | null
  }


  /**
   * Model chatgroups
   */

  export type AggregateChatgroups = {
    _count: ChatgroupsCountAggregateOutputType | null
    _avg: ChatgroupsAvgAggregateOutputType | null
    _sum: ChatgroupsSumAggregateOutputType | null
    _min: ChatgroupsMinAggregateOutputType | null
    _max: ChatgroupsMaxAggregateOutputType | null
  }

  export type ChatgroupsAvgAggregateOutputType = {
    id: number | null
    ownerId: number | null
    deletedBy: number | null
  }

  export type ChatgroupsSumAggregateOutputType = {
    id: number | null
    ownerId: number | null
    deletedBy: number | null
  }

  export type ChatgroupsMinAggregateOutputType = {
    id: number | null
    keyForChatOne: string | null
    name: string | null
    ownerId: number | null
    deletedBy: number | null
    isDeleted: boolean | null
    deletedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ChatgroupsMaxAggregateOutputType = {
    id: number | null
    keyForChatOne: string | null
    name: string | null
    ownerId: number | null
    deletedBy: number | null
    isDeleted: boolean | null
    deletedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ChatgroupsCountAggregateOutputType = {
    id: number
    keyForChatOne: number
    name: number
    ownerId: number
    deletedBy: number
    isDeleted: number
    deletedAt: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ChatgroupsAvgAggregateInputType = {
    id?: true
    ownerId?: true
    deletedBy?: true
  }

  export type ChatgroupsSumAggregateInputType = {
    id?: true
    ownerId?: true
    deletedBy?: true
  }

  export type ChatgroupsMinAggregateInputType = {
    id?: true
    keyForChatOne?: true
    name?: true
    ownerId?: true
    deletedBy?: true
    isDeleted?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ChatgroupsMaxAggregateInputType = {
    id?: true
    keyForChatOne?: true
    name?: true
    ownerId?: true
    deletedBy?: true
    isDeleted?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ChatgroupsCountAggregateInputType = {
    id?: true
    keyForChatOne?: true
    name?: true
    ownerId?: true
    deletedBy?: true
    isDeleted?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ChatgroupsAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which chatgroups to aggregate.
     */
    where?: chatgroupsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of chatgroups to fetch.
     */
    orderBy?: chatgroupsOrderByWithRelationInput | chatgroupsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: chatgroupsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` chatgroups from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` chatgroups.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned chatgroups
    **/
    _count?: true | ChatgroupsCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ChatgroupsAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ChatgroupsSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ChatgroupsMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ChatgroupsMaxAggregateInputType
  }

  export type GetChatgroupsAggregateType<T extends ChatgroupsAggregateArgs> = {
        [P in keyof T & keyof AggregateChatgroups]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateChatgroups[P]>
      : GetScalarType<T[P], AggregateChatgroups[P]>
  }




  export type chatgroupsGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: chatgroupsWhereInput
    orderBy?: chatgroupsOrderByWithAggregationInput | chatgroupsOrderByWithAggregationInput[]
    by: ChatgroupsScalarFieldEnum[] | ChatgroupsScalarFieldEnum
    having?: chatgroupsScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ChatgroupsCountAggregateInputType | true
    _avg?: ChatgroupsAvgAggregateInputType
    _sum?: ChatgroupsSumAggregateInputType
    _min?: ChatgroupsMinAggregateInputType
    _max?: ChatgroupsMaxAggregateInputType
  }

  export type ChatgroupsGroupByOutputType = {
    id: number
    keyForChatOne: string | null
    name: string | null
    ownerId: number | null
    deletedBy: number
    isDeleted: boolean
    deletedAt: Date | null
    createdAt: Date
    updatedAt: Date
    _count: ChatgroupsCountAggregateOutputType | null
    _avg: ChatgroupsAvgAggregateOutputType | null
    _sum: ChatgroupsSumAggregateOutputType | null
    _min: ChatgroupsMinAggregateOutputType | null
    _max: ChatgroupsMaxAggregateOutputType | null
  }

  type GetChatgroupsGroupByPayload<T extends chatgroupsGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ChatgroupsGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ChatgroupsGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ChatgroupsGroupByOutputType[P]>
            : GetScalarType<T[P], ChatgroupsGroupByOutputType[P]>
        }
      >
    >


  export type chatgroupsSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    keyForChatOne?: boolean
    name?: boolean
    ownerId?: boolean
    deletedBy?: boolean
    isDeleted?: boolean
    deletedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    chatgroupmembers?: boolean | chatgroups$chatgroupmembersArgs<ExtArgs>
    users?: boolean | chatgroups$usersArgs<ExtArgs>
    chatmessages?: boolean | chatgroups$chatmessagesArgs<ExtArgs>
    _count?: boolean | ChatgroupsCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["chatgroups"]>



  export type chatgroupsSelectScalar = {
    id?: boolean
    keyForChatOne?: boolean
    name?: boolean
    ownerId?: boolean
    deletedBy?: boolean
    isDeleted?: boolean
    deletedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type chatgroupsOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "keyForChatOne" | "name" | "ownerId" | "deletedBy" | "isDeleted" | "deletedAt" | "createdAt" | "updatedAt", ExtArgs["result"]["chatgroups"]>
  export type chatgroupsInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    chatgroupmembers?: boolean | chatgroups$chatgroupmembersArgs<ExtArgs>
    users?: boolean | chatgroups$usersArgs<ExtArgs>
    chatmessages?: boolean | chatgroups$chatmessagesArgs<ExtArgs>
    _count?: boolean | ChatgroupsCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $chatgroupsPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "chatgroups"
    objects: {
      chatgroupmembers: Prisma.$chatgroupmembersPayload<ExtArgs>[]
      users: Prisma.$usersPayload<ExtArgs> | null
      chatmessages: Prisma.$chatmessagesPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      keyForChatOne: string | null
      name: string | null
      ownerId: number | null
      deletedBy: number
      isDeleted: boolean
      deletedAt: Date | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["chatgroups"]>
    composites: {}
  }

  type chatgroupsGetPayload<S extends boolean | null | undefined | chatgroupsDefaultArgs> = $Result.GetResult<Prisma.$chatgroupsPayload, S>

  type chatgroupsCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<chatgroupsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ChatgroupsCountAggregateInputType | true
    }

  export interface chatgroupsDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['chatgroups'], meta: { name: 'chatgroups' } }
    /**
     * Find zero or one Chatgroups that matches the filter.
     * @param {chatgroupsFindUniqueArgs} args - Arguments to find a Chatgroups
     * @example
     * // Get one Chatgroups
     * const chatgroups = await prisma.chatgroups.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends chatgroupsFindUniqueArgs>(args: SelectSubset<T, chatgroupsFindUniqueArgs<ExtArgs>>): Prisma__chatgroupsClient<$Result.GetResult<Prisma.$chatgroupsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Chatgroups that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {chatgroupsFindUniqueOrThrowArgs} args - Arguments to find a Chatgroups
     * @example
     * // Get one Chatgroups
     * const chatgroups = await prisma.chatgroups.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends chatgroupsFindUniqueOrThrowArgs>(args: SelectSubset<T, chatgroupsFindUniqueOrThrowArgs<ExtArgs>>): Prisma__chatgroupsClient<$Result.GetResult<Prisma.$chatgroupsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Chatgroups that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {chatgroupsFindFirstArgs} args - Arguments to find a Chatgroups
     * @example
     * // Get one Chatgroups
     * const chatgroups = await prisma.chatgroups.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends chatgroupsFindFirstArgs>(args?: SelectSubset<T, chatgroupsFindFirstArgs<ExtArgs>>): Prisma__chatgroupsClient<$Result.GetResult<Prisma.$chatgroupsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Chatgroups that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {chatgroupsFindFirstOrThrowArgs} args - Arguments to find a Chatgroups
     * @example
     * // Get one Chatgroups
     * const chatgroups = await prisma.chatgroups.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends chatgroupsFindFirstOrThrowArgs>(args?: SelectSubset<T, chatgroupsFindFirstOrThrowArgs<ExtArgs>>): Prisma__chatgroupsClient<$Result.GetResult<Prisma.$chatgroupsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Chatgroups that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {chatgroupsFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Chatgroups
     * const chatgroups = await prisma.chatgroups.findMany()
     * 
     * // Get first 10 Chatgroups
     * const chatgroups = await prisma.chatgroups.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const chatgroupsWithIdOnly = await prisma.chatgroups.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends chatgroupsFindManyArgs>(args?: SelectSubset<T, chatgroupsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$chatgroupsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Chatgroups.
     * @param {chatgroupsCreateArgs} args - Arguments to create a Chatgroups.
     * @example
     * // Create one Chatgroups
     * const Chatgroups = await prisma.chatgroups.create({
     *   data: {
     *     // ... data to create a Chatgroups
     *   }
     * })
     * 
     */
    create<T extends chatgroupsCreateArgs>(args: SelectSubset<T, chatgroupsCreateArgs<ExtArgs>>): Prisma__chatgroupsClient<$Result.GetResult<Prisma.$chatgroupsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Chatgroups.
     * @param {chatgroupsCreateManyArgs} args - Arguments to create many Chatgroups.
     * @example
     * // Create many Chatgroups
     * const chatgroups = await prisma.chatgroups.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends chatgroupsCreateManyArgs>(args?: SelectSubset<T, chatgroupsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Chatgroups.
     * @param {chatgroupsDeleteArgs} args - Arguments to delete one Chatgroups.
     * @example
     * // Delete one Chatgroups
     * const Chatgroups = await prisma.chatgroups.delete({
     *   where: {
     *     // ... filter to delete one Chatgroups
     *   }
     * })
     * 
     */
    delete<T extends chatgroupsDeleteArgs>(args: SelectSubset<T, chatgroupsDeleteArgs<ExtArgs>>): Prisma__chatgroupsClient<$Result.GetResult<Prisma.$chatgroupsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Chatgroups.
     * @param {chatgroupsUpdateArgs} args - Arguments to update one Chatgroups.
     * @example
     * // Update one Chatgroups
     * const chatgroups = await prisma.chatgroups.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends chatgroupsUpdateArgs>(args: SelectSubset<T, chatgroupsUpdateArgs<ExtArgs>>): Prisma__chatgroupsClient<$Result.GetResult<Prisma.$chatgroupsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Chatgroups.
     * @param {chatgroupsDeleteManyArgs} args - Arguments to filter Chatgroups to delete.
     * @example
     * // Delete a few Chatgroups
     * const { count } = await prisma.chatgroups.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends chatgroupsDeleteManyArgs>(args?: SelectSubset<T, chatgroupsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Chatgroups.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {chatgroupsUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Chatgroups
     * const chatgroups = await prisma.chatgroups.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends chatgroupsUpdateManyArgs>(args: SelectSubset<T, chatgroupsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Chatgroups.
     * @param {chatgroupsUpsertArgs} args - Arguments to update or create a Chatgroups.
     * @example
     * // Update or create a Chatgroups
     * const chatgroups = await prisma.chatgroups.upsert({
     *   create: {
     *     // ... data to create a Chatgroups
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Chatgroups we want to update
     *   }
     * })
     */
    upsert<T extends chatgroupsUpsertArgs>(args: SelectSubset<T, chatgroupsUpsertArgs<ExtArgs>>): Prisma__chatgroupsClient<$Result.GetResult<Prisma.$chatgroupsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Chatgroups.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {chatgroupsCountArgs} args - Arguments to filter Chatgroups to count.
     * @example
     * // Count the number of Chatgroups
     * const count = await prisma.chatgroups.count({
     *   where: {
     *     // ... the filter for the Chatgroups we want to count
     *   }
     * })
    **/
    count<T extends chatgroupsCountArgs>(
      args?: Subset<T, chatgroupsCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ChatgroupsCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Chatgroups.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ChatgroupsAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ChatgroupsAggregateArgs>(args: Subset<T, ChatgroupsAggregateArgs>): Prisma.PrismaPromise<GetChatgroupsAggregateType<T>>

    /**
     * Group by Chatgroups.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {chatgroupsGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends chatgroupsGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: chatgroupsGroupByArgs['orderBy'] }
        : { orderBy?: chatgroupsGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, chatgroupsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetChatgroupsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the chatgroups model
   */
  readonly fields: chatgroupsFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for chatgroups.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__chatgroupsClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    chatgroupmembers<T extends chatgroups$chatgroupmembersArgs<ExtArgs> = {}>(args?: Subset<T, chatgroups$chatgroupmembersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$chatgroupmembersPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    users<T extends chatgroups$usersArgs<ExtArgs> = {}>(args?: Subset<T, chatgroups$usersArgs<ExtArgs>>): Prisma__usersClient<$Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    chatmessages<T extends chatgroups$chatmessagesArgs<ExtArgs> = {}>(args?: Subset<T, chatgroups$chatmessagesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$chatmessagesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the chatgroups model
   */
  interface chatgroupsFieldRefs {
    readonly id: FieldRef<"chatgroups", 'Int'>
    readonly keyForChatOne: FieldRef<"chatgroups", 'String'>
    readonly name: FieldRef<"chatgroups", 'String'>
    readonly ownerId: FieldRef<"chatgroups", 'Int'>
    readonly deletedBy: FieldRef<"chatgroups", 'Int'>
    readonly isDeleted: FieldRef<"chatgroups", 'Boolean'>
    readonly deletedAt: FieldRef<"chatgroups", 'DateTime'>
    readonly createdAt: FieldRef<"chatgroups", 'DateTime'>
    readonly updatedAt: FieldRef<"chatgroups", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * chatgroups findUnique
   */
  export type chatgroupsFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the chatgroups
     */
    select?: chatgroupsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the chatgroups
     */
    omit?: chatgroupsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: chatgroupsInclude<ExtArgs> | null
    /**
     * Filter, which chatgroups to fetch.
     */
    where: chatgroupsWhereUniqueInput
  }

  /**
   * chatgroups findUniqueOrThrow
   */
  export type chatgroupsFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the chatgroups
     */
    select?: chatgroupsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the chatgroups
     */
    omit?: chatgroupsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: chatgroupsInclude<ExtArgs> | null
    /**
     * Filter, which chatgroups to fetch.
     */
    where: chatgroupsWhereUniqueInput
  }

  /**
   * chatgroups findFirst
   */
  export type chatgroupsFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the chatgroups
     */
    select?: chatgroupsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the chatgroups
     */
    omit?: chatgroupsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: chatgroupsInclude<ExtArgs> | null
    /**
     * Filter, which chatgroups to fetch.
     */
    where?: chatgroupsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of chatgroups to fetch.
     */
    orderBy?: chatgroupsOrderByWithRelationInput | chatgroupsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for chatgroups.
     */
    cursor?: chatgroupsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` chatgroups from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` chatgroups.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of chatgroups.
     */
    distinct?: ChatgroupsScalarFieldEnum | ChatgroupsScalarFieldEnum[]
  }

  /**
   * chatgroups findFirstOrThrow
   */
  export type chatgroupsFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the chatgroups
     */
    select?: chatgroupsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the chatgroups
     */
    omit?: chatgroupsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: chatgroupsInclude<ExtArgs> | null
    /**
     * Filter, which chatgroups to fetch.
     */
    where?: chatgroupsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of chatgroups to fetch.
     */
    orderBy?: chatgroupsOrderByWithRelationInput | chatgroupsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for chatgroups.
     */
    cursor?: chatgroupsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` chatgroups from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` chatgroups.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of chatgroups.
     */
    distinct?: ChatgroupsScalarFieldEnum | ChatgroupsScalarFieldEnum[]
  }

  /**
   * chatgroups findMany
   */
  export type chatgroupsFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the chatgroups
     */
    select?: chatgroupsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the chatgroups
     */
    omit?: chatgroupsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: chatgroupsInclude<ExtArgs> | null
    /**
     * Filter, which chatgroups to fetch.
     */
    where?: chatgroupsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of chatgroups to fetch.
     */
    orderBy?: chatgroupsOrderByWithRelationInput | chatgroupsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing chatgroups.
     */
    cursor?: chatgroupsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` chatgroups from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` chatgroups.
     */
    skip?: number
    distinct?: ChatgroupsScalarFieldEnum | ChatgroupsScalarFieldEnum[]
  }

  /**
   * chatgroups create
   */
  export type chatgroupsCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the chatgroups
     */
    select?: chatgroupsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the chatgroups
     */
    omit?: chatgroupsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: chatgroupsInclude<ExtArgs> | null
    /**
     * The data needed to create a chatgroups.
     */
    data?: XOR<chatgroupsCreateInput, chatgroupsUncheckedCreateInput>
  }

  /**
   * chatgroups createMany
   */
  export type chatgroupsCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many chatgroups.
     */
    data: chatgroupsCreateManyInput | chatgroupsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * chatgroups update
   */
  export type chatgroupsUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the chatgroups
     */
    select?: chatgroupsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the chatgroups
     */
    omit?: chatgroupsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: chatgroupsInclude<ExtArgs> | null
    /**
     * The data needed to update a chatgroups.
     */
    data: XOR<chatgroupsUpdateInput, chatgroupsUncheckedUpdateInput>
    /**
     * Choose, which chatgroups to update.
     */
    where: chatgroupsWhereUniqueInput
  }

  /**
   * chatgroups updateMany
   */
  export type chatgroupsUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update chatgroups.
     */
    data: XOR<chatgroupsUpdateManyMutationInput, chatgroupsUncheckedUpdateManyInput>
    /**
     * Filter which chatgroups to update
     */
    where?: chatgroupsWhereInput
    /**
     * Limit how many chatgroups to update.
     */
    limit?: number
  }

  /**
   * chatgroups upsert
   */
  export type chatgroupsUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the chatgroups
     */
    select?: chatgroupsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the chatgroups
     */
    omit?: chatgroupsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: chatgroupsInclude<ExtArgs> | null
    /**
     * The filter to search for the chatgroups to update in case it exists.
     */
    where: chatgroupsWhereUniqueInput
    /**
     * In case the chatgroups found by the `where` argument doesn't exist, create a new chatgroups with this data.
     */
    create: XOR<chatgroupsCreateInput, chatgroupsUncheckedCreateInput>
    /**
     * In case the chatgroups was found with the provided `where` argument, update it with this data.
     */
    update: XOR<chatgroupsUpdateInput, chatgroupsUncheckedUpdateInput>
  }

  /**
   * chatgroups delete
   */
  export type chatgroupsDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the chatgroups
     */
    select?: chatgroupsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the chatgroups
     */
    omit?: chatgroupsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: chatgroupsInclude<ExtArgs> | null
    /**
     * Filter which chatgroups to delete.
     */
    where: chatgroupsWhereUniqueInput
  }

  /**
   * chatgroups deleteMany
   */
  export type chatgroupsDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which chatgroups to delete
     */
    where?: chatgroupsWhereInput
    /**
     * Limit how many chatgroups to delete.
     */
    limit?: number
  }

  /**
   * chatgroups.chatgroupmembers
   */
  export type chatgroups$chatgroupmembersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the chatgroupmembers
     */
    select?: chatgroupmembersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the chatgroupmembers
     */
    omit?: chatgroupmembersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: chatgroupmembersInclude<ExtArgs> | null
    where?: chatgroupmembersWhereInput
    orderBy?: chatgroupmembersOrderByWithRelationInput | chatgroupmembersOrderByWithRelationInput[]
    cursor?: chatgroupmembersWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ChatgroupmembersScalarFieldEnum | ChatgroupmembersScalarFieldEnum[]
  }

  /**
   * chatgroups.users
   */
  export type chatgroups$usersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the users
     */
    select?: usersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the users
     */
    omit?: usersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: usersInclude<ExtArgs> | null
    where?: usersWhereInput
  }

  /**
   * chatgroups.chatmessages
   */
  export type chatgroups$chatmessagesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the chatmessages
     */
    select?: chatmessagesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the chatmessages
     */
    omit?: chatmessagesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: chatmessagesInclude<ExtArgs> | null
    where?: chatmessagesWhereInput
    orderBy?: chatmessagesOrderByWithRelationInput | chatmessagesOrderByWithRelationInput[]
    cursor?: chatmessagesWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ChatmessagesScalarFieldEnum | ChatmessagesScalarFieldEnum[]
  }

  /**
   * chatgroups without action
   */
  export type chatgroupsDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the chatgroups
     */
    select?: chatgroupsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the chatgroups
     */
    omit?: chatgroupsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: chatgroupsInclude<ExtArgs> | null
  }


  /**
   * Model chatmessages
   */

  export type AggregateChatmessages = {
    _count: ChatmessagesCountAggregateOutputType | null
    _avg: ChatmessagesAvgAggregateOutputType | null
    _sum: ChatmessagesSumAggregateOutputType | null
    _min: ChatmessagesMinAggregateOutputType | null
    _max: ChatmessagesMaxAggregateOutputType | null
  }

  export type ChatmessagesAvgAggregateOutputType = {
    id: number | null
    chatGroupId: number | null
    userIdSender: number | null
    deletedBy: number | null
  }

  export type ChatmessagesSumAggregateOutputType = {
    id: number | null
    chatGroupId: number | null
    userIdSender: number | null
    deletedBy: number | null
  }

  export type ChatmessagesMinAggregateOutputType = {
    id: number | null
    chatGroupId: number | null
    userIdSender: number | null
    messageText: string | null
    deletedBy: number | null
    isDeleted: boolean | null
    deletedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ChatmessagesMaxAggregateOutputType = {
    id: number | null
    chatGroupId: number | null
    userIdSender: number | null
    messageText: string | null
    deletedBy: number | null
    isDeleted: boolean | null
    deletedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ChatmessagesCountAggregateOutputType = {
    id: number
    chatGroupId: number
    userIdSender: number
    messageText: number
    deletedBy: number
    isDeleted: number
    deletedAt: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ChatmessagesAvgAggregateInputType = {
    id?: true
    chatGroupId?: true
    userIdSender?: true
    deletedBy?: true
  }

  export type ChatmessagesSumAggregateInputType = {
    id?: true
    chatGroupId?: true
    userIdSender?: true
    deletedBy?: true
  }

  export type ChatmessagesMinAggregateInputType = {
    id?: true
    chatGroupId?: true
    userIdSender?: true
    messageText?: true
    deletedBy?: true
    isDeleted?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ChatmessagesMaxAggregateInputType = {
    id?: true
    chatGroupId?: true
    userIdSender?: true
    messageText?: true
    deletedBy?: true
    isDeleted?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ChatmessagesCountAggregateInputType = {
    id?: true
    chatGroupId?: true
    userIdSender?: true
    messageText?: true
    deletedBy?: true
    isDeleted?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ChatmessagesAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which chatmessages to aggregate.
     */
    where?: chatmessagesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of chatmessages to fetch.
     */
    orderBy?: chatmessagesOrderByWithRelationInput | chatmessagesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: chatmessagesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` chatmessages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` chatmessages.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned chatmessages
    **/
    _count?: true | ChatmessagesCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ChatmessagesAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ChatmessagesSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ChatmessagesMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ChatmessagesMaxAggregateInputType
  }

  export type GetChatmessagesAggregateType<T extends ChatmessagesAggregateArgs> = {
        [P in keyof T & keyof AggregateChatmessages]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateChatmessages[P]>
      : GetScalarType<T[P], AggregateChatmessages[P]>
  }




  export type chatmessagesGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: chatmessagesWhereInput
    orderBy?: chatmessagesOrderByWithAggregationInput | chatmessagesOrderByWithAggregationInput[]
    by: ChatmessagesScalarFieldEnum[] | ChatmessagesScalarFieldEnum
    having?: chatmessagesScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ChatmessagesCountAggregateInputType | true
    _avg?: ChatmessagesAvgAggregateInputType
    _sum?: ChatmessagesSumAggregateInputType
    _min?: ChatmessagesMinAggregateInputType
    _max?: ChatmessagesMaxAggregateInputType
  }

  export type ChatmessagesGroupByOutputType = {
    id: number
    chatGroupId: number
    userIdSender: number
    messageText: string | null
    deletedBy: number
    isDeleted: boolean
    deletedAt: Date | null
    createdAt: Date
    updatedAt: Date
    _count: ChatmessagesCountAggregateOutputType | null
    _avg: ChatmessagesAvgAggregateOutputType | null
    _sum: ChatmessagesSumAggregateOutputType | null
    _min: ChatmessagesMinAggregateOutputType | null
    _max: ChatmessagesMaxAggregateOutputType | null
  }

  type GetChatmessagesGroupByPayload<T extends chatmessagesGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ChatmessagesGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ChatmessagesGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ChatmessagesGroupByOutputType[P]>
            : GetScalarType<T[P], ChatmessagesGroupByOutputType[P]>
        }
      >
    >


  export type chatmessagesSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    chatGroupId?: boolean
    userIdSender?: boolean
    messageText?: boolean
    deletedBy?: boolean
    isDeleted?: boolean
    deletedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    chatgroups?: boolean | chatgroupsDefaultArgs<ExtArgs>
    users?: boolean | usersDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["chatmessages"]>



  export type chatmessagesSelectScalar = {
    id?: boolean
    chatGroupId?: boolean
    userIdSender?: boolean
    messageText?: boolean
    deletedBy?: boolean
    isDeleted?: boolean
    deletedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type chatmessagesOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "chatGroupId" | "userIdSender" | "messageText" | "deletedBy" | "isDeleted" | "deletedAt" | "createdAt" | "updatedAt", ExtArgs["result"]["chatmessages"]>
  export type chatmessagesInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    chatgroups?: boolean | chatgroupsDefaultArgs<ExtArgs>
    users?: boolean | usersDefaultArgs<ExtArgs>
  }

  export type $chatmessagesPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "chatmessages"
    objects: {
      chatgroups: Prisma.$chatgroupsPayload<ExtArgs>
      users: Prisma.$usersPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      chatGroupId: number
      userIdSender: number
      messageText: string | null
      deletedBy: number
      isDeleted: boolean
      deletedAt: Date | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["chatmessages"]>
    composites: {}
  }

  type chatmessagesGetPayload<S extends boolean | null | undefined | chatmessagesDefaultArgs> = $Result.GetResult<Prisma.$chatmessagesPayload, S>

  type chatmessagesCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<chatmessagesFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ChatmessagesCountAggregateInputType | true
    }

  export interface chatmessagesDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['chatmessages'], meta: { name: 'chatmessages' } }
    /**
     * Find zero or one Chatmessages that matches the filter.
     * @param {chatmessagesFindUniqueArgs} args - Arguments to find a Chatmessages
     * @example
     * // Get one Chatmessages
     * const chatmessages = await prisma.chatmessages.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends chatmessagesFindUniqueArgs>(args: SelectSubset<T, chatmessagesFindUniqueArgs<ExtArgs>>): Prisma__chatmessagesClient<$Result.GetResult<Prisma.$chatmessagesPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Chatmessages that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {chatmessagesFindUniqueOrThrowArgs} args - Arguments to find a Chatmessages
     * @example
     * // Get one Chatmessages
     * const chatmessages = await prisma.chatmessages.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends chatmessagesFindUniqueOrThrowArgs>(args: SelectSubset<T, chatmessagesFindUniqueOrThrowArgs<ExtArgs>>): Prisma__chatmessagesClient<$Result.GetResult<Prisma.$chatmessagesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Chatmessages that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {chatmessagesFindFirstArgs} args - Arguments to find a Chatmessages
     * @example
     * // Get one Chatmessages
     * const chatmessages = await prisma.chatmessages.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends chatmessagesFindFirstArgs>(args?: SelectSubset<T, chatmessagesFindFirstArgs<ExtArgs>>): Prisma__chatmessagesClient<$Result.GetResult<Prisma.$chatmessagesPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Chatmessages that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {chatmessagesFindFirstOrThrowArgs} args - Arguments to find a Chatmessages
     * @example
     * // Get one Chatmessages
     * const chatmessages = await prisma.chatmessages.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends chatmessagesFindFirstOrThrowArgs>(args?: SelectSubset<T, chatmessagesFindFirstOrThrowArgs<ExtArgs>>): Prisma__chatmessagesClient<$Result.GetResult<Prisma.$chatmessagesPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Chatmessages that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {chatmessagesFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Chatmessages
     * const chatmessages = await prisma.chatmessages.findMany()
     * 
     * // Get first 10 Chatmessages
     * const chatmessages = await prisma.chatmessages.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const chatmessagesWithIdOnly = await prisma.chatmessages.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends chatmessagesFindManyArgs>(args?: SelectSubset<T, chatmessagesFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$chatmessagesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Chatmessages.
     * @param {chatmessagesCreateArgs} args - Arguments to create a Chatmessages.
     * @example
     * // Create one Chatmessages
     * const Chatmessages = await prisma.chatmessages.create({
     *   data: {
     *     // ... data to create a Chatmessages
     *   }
     * })
     * 
     */
    create<T extends chatmessagesCreateArgs>(args: SelectSubset<T, chatmessagesCreateArgs<ExtArgs>>): Prisma__chatmessagesClient<$Result.GetResult<Prisma.$chatmessagesPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Chatmessages.
     * @param {chatmessagesCreateManyArgs} args - Arguments to create many Chatmessages.
     * @example
     * // Create many Chatmessages
     * const chatmessages = await prisma.chatmessages.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends chatmessagesCreateManyArgs>(args?: SelectSubset<T, chatmessagesCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Chatmessages.
     * @param {chatmessagesDeleteArgs} args - Arguments to delete one Chatmessages.
     * @example
     * // Delete one Chatmessages
     * const Chatmessages = await prisma.chatmessages.delete({
     *   where: {
     *     // ... filter to delete one Chatmessages
     *   }
     * })
     * 
     */
    delete<T extends chatmessagesDeleteArgs>(args: SelectSubset<T, chatmessagesDeleteArgs<ExtArgs>>): Prisma__chatmessagesClient<$Result.GetResult<Prisma.$chatmessagesPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Chatmessages.
     * @param {chatmessagesUpdateArgs} args - Arguments to update one Chatmessages.
     * @example
     * // Update one Chatmessages
     * const chatmessages = await prisma.chatmessages.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends chatmessagesUpdateArgs>(args: SelectSubset<T, chatmessagesUpdateArgs<ExtArgs>>): Prisma__chatmessagesClient<$Result.GetResult<Prisma.$chatmessagesPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Chatmessages.
     * @param {chatmessagesDeleteManyArgs} args - Arguments to filter Chatmessages to delete.
     * @example
     * // Delete a few Chatmessages
     * const { count } = await prisma.chatmessages.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends chatmessagesDeleteManyArgs>(args?: SelectSubset<T, chatmessagesDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Chatmessages.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {chatmessagesUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Chatmessages
     * const chatmessages = await prisma.chatmessages.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends chatmessagesUpdateManyArgs>(args: SelectSubset<T, chatmessagesUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Chatmessages.
     * @param {chatmessagesUpsertArgs} args - Arguments to update or create a Chatmessages.
     * @example
     * // Update or create a Chatmessages
     * const chatmessages = await prisma.chatmessages.upsert({
     *   create: {
     *     // ... data to create a Chatmessages
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Chatmessages we want to update
     *   }
     * })
     */
    upsert<T extends chatmessagesUpsertArgs>(args: SelectSubset<T, chatmessagesUpsertArgs<ExtArgs>>): Prisma__chatmessagesClient<$Result.GetResult<Prisma.$chatmessagesPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Chatmessages.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {chatmessagesCountArgs} args - Arguments to filter Chatmessages to count.
     * @example
     * // Count the number of Chatmessages
     * const count = await prisma.chatmessages.count({
     *   where: {
     *     // ... the filter for the Chatmessages we want to count
     *   }
     * })
    **/
    count<T extends chatmessagesCountArgs>(
      args?: Subset<T, chatmessagesCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ChatmessagesCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Chatmessages.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ChatmessagesAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ChatmessagesAggregateArgs>(args: Subset<T, ChatmessagesAggregateArgs>): Prisma.PrismaPromise<GetChatmessagesAggregateType<T>>

    /**
     * Group by Chatmessages.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {chatmessagesGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends chatmessagesGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: chatmessagesGroupByArgs['orderBy'] }
        : { orderBy?: chatmessagesGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, chatmessagesGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetChatmessagesGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the chatmessages model
   */
  readonly fields: chatmessagesFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for chatmessages.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__chatmessagesClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    chatgroups<T extends chatgroupsDefaultArgs<ExtArgs> = {}>(args?: Subset<T, chatgroupsDefaultArgs<ExtArgs>>): Prisma__chatgroupsClient<$Result.GetResult<Prisma.$chatgroupsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    users<T extends usersDefaultArgs<ExtArgs> = {}>(args?: Subset<T, usersDefaultArgs<ExtArgs>>): Prisma__usersClient<$Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the chatmessages model
   */
  interface chatmessagesFieldRefs {
    readonly id: FieldRef<"chatmessages", 'Int'>
    readonly chatGroupId: FieldRef<"chatmessages", 'Int'>
    readonly userIdSender: FieldRef<"chatmessages", 'Int'>
    readonly messageText: FieldRef<"chatmessages", 'String'>
    readonly deletedBy: FieldRef<"chatmessages", 'Int'>
    readonly isDeleted: FieldRef<"chatmessages", 'Boolean'>
    readonly deletedAt: FieldRef<"chatmessages", 'DateTime'>
    readonly createdAt: FieldRef<"chatmessages", 'DateTime'>
    readonly updatedAt: FieldRef<"chatmessages", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * chatmessages findUnique
   */
  export type chatmessagesFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the chatmessages
     */
    select?: chatmessagesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the chatmessages
     */
    omit?: chatmessagesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: chatmessagesInclude<ExtArgs> | null
    /**
     * Filter, which chatmessages to fetch.
     */
    where: chatmessagesWhereUniqueInput
  }

  /**
   * chatmessages findUniqueOrThrow
   */
  export type chatmessagesFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the chatmessages
     */
    select?: chatmessagesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the chatmessages
     */
    omit?: chatmessagesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: chatmessagesInclude<ExtArgs> | null
    /**
     * Filter, which chatmessages to fetch.
     */
    where: chatmessagesWhereUniqueInput
  }

  /**
   * chatmessages findFirst
   */
  export type chatmessagesFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the chatmessages
     */
    select?: chatmessagesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the chatmessages
     */
    omit?: chatmessagesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: chatmessagesInclude<ExtArgs> | null
    /**
     * Filter, which chatmessages to fetch.
     */
    where?: chatmessagesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of chatmessages to fetch.
     */
    orderBy?: chatmessagesOrderByWithRelationInput | chatmessagesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for chatmessages.
     */
    cursor?: chatmessagesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` chatmessages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` chatmessages.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of chatmessages.
     */
    distinct?: ChatmessagesScalarFieldEnum | ChatmessagesScalarFieldEnum[]
  }

  /**
   * chatmessages findFirstOrThrow
   */
  export type chatmessagesFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the chatmessages
     */
    select?: chatmessagesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the chatmessages
     */
    omit?: chatmessagesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: chatmessagesInclude<ExtArgs> | null
    /**
     * Filter, which chatmessages to fetch.
     */
    where?: chatmessagesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of chatmessages to fetch.
     */
    orderBy?: chatmessagesOrderByWithRelationInput | chatmessagesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for chatmessages.
     */
    cursor?: chatmessagesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` chatmessages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` chatmessages.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of chatmessages.
     */
    distinct?: ChatmessagesScalarFieldEnum | ChatmessagesScalarFieldEnum[]
  }

  /**
   * chatmessages findMany
   */
  export type chatmessagesFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the chatmessages
     */
    select?: chatmessagesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the chatmessages
     */
    omit?: chatmessagesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: chatmessagesInclude<ExtArgs> | null
    /**
     * Filter, which chatmessages to fetch.
     */
    where?: chatmessagesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of chatmessages to fetch.
     */
    orderBy?: chatmessagesOrderByWithRelationInput | chatmessagesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing chatmessages.
     */
    cursor?: chatmessagesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` chatmessages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` chatmessages.
     */
    skip?: number
    distinct?: ChatmessagesScalarFieldEnum | ChatmessagesScalarFieldEnum[]
  }

  /**
   * chatmessages create
   */
  export type chatmessagesCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the chatmessages
     */
    select?: chatmessagesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the chatmessages
     */
    omit?: chatmessagesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: chatmessagesInclude<ExtArgs> | null
    /**
     * The data needed to create a chatmessages.
     */
    data: XOR<chatmessagesCreateInput, chatmessagesUncheckedCreateInput>
  }

  /**
   * chatmessages createMany
   */
  export type chatmessagesCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many chatmessages.
     */
    data: chatmessagesCreateManyInput | chatmessagesCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * chatmessages update
   */
  export type chatmessagesUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the chatmessages
     */
    select?: chatmessagesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the chatmessages
     */
    omit?: chatmessagesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: chatmessagesInclude<ExtArgs> | null
    /**
     * The data needed to update a chatmessages.
     */
    data: XOR<chatmessagesUpdateInput, chatmessagesUncheckedUpdateInput>
    /**
     * Choose, which chatmessages to update.
     */
    where: chatmessagesWhereUniqueInput
  }

  /**
   * chatmessages updateMany
   */
  export type chatmessagesUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update chatmessages.
     */
    data: XOR<chatmessagesUpdateManyMutationInput, chatmessagesUncheckedUpdateManyInput>
    /**
     * Filter which chatmessages to update
     */
    where?: chatmessagesWhereInput
    /**
     * Limit how many chatmessages to update.
     */
    limit?: number
  }

  /**
   * chatmessages upsert
   */
  export type chatmessagesUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the chatmessages
     */
    select?: chatmessagesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the chatmessages
     */
    omit?: chatmessagesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: chatmessagesInclude<ExtArgs> | null
    /**
     * The filter to search for the chatmessages to update in case it exists.
     */
    where: chatmessagesWhereUniqueInput
    /**
     * In case the chatmessages found by the `where` argument doesn't exist, create a new chatmessages with this data.
     */
    create: XOR<chatmessagesCreateInput, chatmessagesUncheckedCreateInput>
    /**
     * In case the chatmessages was found with the provided `where` argument, update it with this data.
     */
    update: XOR<chatmessagesUpdateInput, chatmessagesUncheckedUpdateInput>
  }

  /**
   * chatmessages delete
   */
  export type chatmessagesDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the chatmessages
     */
    select?: chatmessagesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the chatmessages
     */
    omit?: chatmessagesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: chatmessagesInclude<ExtArgs> | null
    /**
     * Filter which chatmessages to delete.
     */
    where: chatmessagesWhereUniqueInput
  }

  /**
   * chatmessages deleteMany
   */
  export type chatmessagesDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which chatmessages to delete
     */
    where?: chatmessagesWhereInput
    /**
     * Limit how many chatmessages to delete.
     */
    limit?: number
  }

  /**
   * chatmessages without action
   */
  export type chatmessagesDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the chatmessages
     */
    select?: chatmessagesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the chatmessages
     */
    omit?: chatmessagesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: chatmessagesInclude<ExtArgs> | null
  }


  /**
   * Model chats
   */

  export type AggregateChats = {
    _count: ChatsCountAggregateOutputType | null
    _avg: ChatsAvgAggregateOutputType | null
    _sum: ChatsSumAggregateOutputType | null
    _min: ChatsMinAggregateOutputType | null
    _max: ChatsMaxAggregateOutputType | null
  }

  export type ChatsAvgAggregateOutputType = {
    id: number | null
    userId: number | null
    deletedBy: number | null
  }

  export type ChatsSumAggregateOutputType = {
    id: number | null
    userId: number | null
    deletedBy: number | null
  }

  export type ChatsMinAggregateOutputType = {
    id: number | null
    message: string | null
    userId: number | null
    roomId: string | null
    deletedBy: number | null
    isDeleted: boolean | null
    deletedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ChatsMaxAggregateOutputType = {
    id: number | null
    message: string | null
    userId: number | null
    roomId: string | null
    deletedBy: number | null
    isDeleted: boolean | null
    deletedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ChatsCountAggregateOutputType = {
    id: number
    message: number
    userId: number
    roomId: number
    deletedBy: number
    isDeleted: number
    deletedAt: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ChatsAvgAggregateInputType = {
    id?: true
    userId?: true
    deletedBy?: true
  }

  export type ChatsSumAggregateInputType = {
    id?: true
    userId?: true
    deletedBy?: true
  }

  export type ChatsMinAggregateInputType = {
    id?: true
    message?: true
    userId?: true
    roomId?: true
    deletedBy?: true
    isDeleted?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ChatsMaxAggregateInputType = {
    id?: true
    message?: true
    userId?: true
    roomId?: true
    deletedBy?: true
    isDeleted?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ChatsCountAggregateInputType = {
    id?: true
    message?: true
    userId?: true
    roomId?: true
    deletedBy?: true
    isDeleted?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ChatsAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which chats to aggregate.
     */
    where?: chatsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of chats to fetch.
     */
    orderBy?: chatsOrderByWithRelationInput | chatsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: chatsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` chats from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` chats.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned chats
    **/
    _count?: true | ChatsCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ChatsAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ChatsSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ChatsMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ChatsMaxAggregateInputType
  }

  export type GetChatsAggregateType<T extends ChatsAggregateArgs> = {
        [P in keyof T & keyof AggregateChats]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateChats[P]>
      : GetScalarType<T[P], AggregateChats[P]>
  }




  export type chatsGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: chatsWhereInput
    orderBy?: chatsOrderByWithAggregationInput | chatsOrderByWithAggregationInput[]
    by: ChatsScalarFieldEnum[] | ChatsScalarFieldEnum
    having?: chatsScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ChatsCountAggregateInputType | true
    _avg?: ChatsAvgAggregateInputType
    _sum?: ChatsSumAggregateInputType
    _min?: ChatsMinAggregateInputType
    _max?: ChatsMaxAggregateInputType
  }

  export type ChatsGroupByOutputType = {
    id: number
    message: string | null
    userId: number
    roomId: string
    deletedBy: number
    isDeleted: boolean
    deletedAt: Date | null
    createdAt: Date
    updatedAt: Date
    _count: ChatsCountAggregateOutputType | null
    _avg: ChatsAvgAggregateOutputType | null
    _sum: ChatsSumAggregateOutputType | null
    _min: ChatsMinAggregateOutputType | null
    _max: ChatsMaxAggregateOutputType | null
  }

  type GetChatsGroupByPayload<T extends chatsGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ChatsGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ChatsGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ChatsGroupByOutputType[P]>
            : GetScalarType<T[P], ChatsGroupByOutputType[P]>
        }
      >
    >


  export type chatsSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    message?: boolean
    userId?: boolean
    roomId?: boolean
    deletedBy?: boolean
    isDeleted?: boolean
    deletedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    users?: boolean | usersDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["chats"]>



  export type chatsSelectScalar = {
    id?: boolean
    message?: boolean
    userId?: boolean
    roomId?: boolean
    deletedBy?: boolean
    isDeleted?: boolean
    deletedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type chatsOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "message" | "userId" | "roomId" | "deletedBy" | "isDeleted" | "deletedAt" | "createdAt" | "updatedAt", ExtArgs["result"]["chats"]>
  export type chatsInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    users?: boolean | usersDefaultArgs<ExtArgs>
  }

  export type $chatsPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "chats"
    objects: {
      users: Prisma.$usersPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      message: string | null
      userId: number
      roomId: string
      deletedBy: number
      isDeleted: boolean
      deletedAt: Date | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["chats"]>
    composites: {}
  }

  type chatsGetPayload<S extends boolean | null | undefined | chatsDefaultArgs> = $Result.GetResult<Prisma.$chatsPayload, S>

  type chatsCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<chatsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ChatsCountAggregateInputType | true
    }

  export interface chatsDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['chats'], meta: { name: 'chats' } }
    /**
     * Find zero or one Chats that matches the filter.
     * @param {chatsFindUniqueArgs} args - Arguments to find a Chats
     * @example
     * // Get one Chats
     * const chats = await prisma.chats.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends chatsFindUniqueArgs>(args: SelectSubset<T, chatsFindUniqueArgs<ExtArgs>>): Prisma__chatsClient<$Result.GetResult<Prisma.$chatsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Chats that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {chatsFindUniqueOrThrowArgs} args - Arguments to find a Chats
     * @example
     * // Get one Chats
     * const chats = await prisma.chats.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends chatsFindUniqueOrThrowArgs>(args: SelectSubset<T, chatsFindUniqueOrThrowArgs<ExtArgs>>): Prisma__chatsClient<$Result.GetResult<Prisma.$chatsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Chats that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {chatsFindFirstArgs} args - Arguments to find a Chats
     * @example
     * // Get one Chats
     * const chats = await prisma.chats.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends chatsFindFirstArgs>(args?: SelectSubset<T, chatsFindFirstArgs<ExtArgs>>): Prisma__chatsClient<$Result.GetResult<Prisma.$chatsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Chats that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {chatsFindFirstOrThrowArgs} args - Arguments to find a Chats
     * @example
     * // Get one Chats
     * const chats = await prisma.chats.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends chatsFindFirstOrThrowArgs>(args?: SelectSubset<T, chatsFindFirstOrThrowArgs<ExtArgs>>): Prisma__chatsClient<$Result.GetResult<Prisma.$chatsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Chats that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {chatsFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Chats
     * const chats = await prisma.chats.findMany()
     * 
     * // Get first 10 Chats
     * const chats = await prisma.chats.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const chatsWithIdOnly = await prisma.chats.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends chatsFindManyArgs>(args?: SelectSubset<T, chatsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$chatsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Chats.
     * @param {chatsCreateArgs} args - Arguments to create a Chats.
     * @example
     * // Create one Chats
     * const Chats = await prisma.chats.create({
     *   data: {
     *     // ... data to create a Chats
     *   }
     * })
     * 
     */
    create<T extends chatsCreateArgs>(args: SelectSubset<T, chatsCreateArgs<ExtArgs>>): Prisma__chatsClient<$Result.GetResult<Prisma.$chatsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Chats.
     * @param {chatsCreateManyArgs} args - Arguments to create many Chats.
     * @example
     * // Create many Chats
     * const chats = await prisma.chats.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends chatsCreateManyArgs>(args?: SelectSubset<T, chatsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Chats.
     * @param {chatsDeleteArgs} args - Arguments to delete one Chats.
     * @example
     * // Delete one Chats
     * const Chats = await prisma.chats.delete({
     *   where: {
     *     // ... filter to delete one Chats
     *   }
     * })
     * 
     */
    delete<T extends chatsDeleteArgs>(args: SelectSubset<T, chatsDeleteArgs<ExtArgs>>): Prisma__chatsClient<$Result.GetResult<Prisma.$chatsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Chats.
     * @param {chatsUpdateArgs} args - Arguments to update one Chats.
     * @example
     * // Update one Chats
     * const chats = await prisma.chats.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends chatsUpdateArgs>(args: SelectSubset<T, chatsUpdateArgs<ExtArgs>>): Prisma__chatsClient<$Result.GetResult<Prisma.$chatsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Chats.
     * @param {chatsDeleteManyArgs} args - Arguments to filter Chats to delete.
     * @example
     * // Delete a few Chats
     * const { count } = await prisma.chats.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends chatsDeleteManyArgs>(args?: SelectSubset<T, chatsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Chats.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {chatsUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Chats
     * const chats = await prisma.chats.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends chatsUpdateManyArgs>(args: SelectSubset<T, chatsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Chats.
     * @param {chatsUpsertArgs} args - Arguments to update or create a Chats.
     * @example
     * // Update or create a Chats
     * const chats = await prisma.chats.upsert({
     *   create: {
     *     // ... data to create a Chats
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Chats we want to update
     *   }
     * })
     */
    upsert<T extends chatsUpsertArgs>(args: SelectSubset<T, chatsUpsertArgs<ExtArgs>>): Prisma__chatsClient<$Result.GetResult<Prisma.$chatsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Chats.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {chatsCountArgs} args - Arguments to filter Chats to count.
     * @example
     * // Count the number of Chats
     * const count = await prisma.chats.count({
     *   where: {
     *     // ... the filter for the Chats we want to count
     *   }
     * })
    **/
    count<T extends chatsCountArgs>(
      args?: Subset<T, chatsCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ChatsCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Chats.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ChatsAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ChatsAggregateArgs>(args: Subset<T, ChatsAggregateArgs>): Prisma.PrismaPromise<GetChatsAggregateType<T>>

    /**
     * Group by Chats.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {chatsGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends chatsGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: chatsGroupByArgs['orderBy'] }
        : { orderBy?: chatsGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, chatsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetChatsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the chats model
   */
  readonly fields: chatsFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for chats.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__chatsClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    users<T extends usersDefaultArgs<ExtArgs> = {}>(args?: Subset<T, usersDefaultArgs<ExtArgs>>): Prisma__usersClient<$Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the chats model
   */
  interface chatsFieldRefs {
    readonly id: FieldRef<"chats", 'Int'>
    readonly message: FieldRef<"chats", 'String'>
    readonly userId: FieldRef<"chats", 'Int'>
    readonly roomId: FieldRef<"chats", 'String'>
    readonly deletedBy: FieldRef<"chats", 'Int'>
    readonly isDeleted: FieldRef<"chats", 'Boolean'>
    readonly deletedAt: FieldRef<"chats", 'DateTime'>
    readonly createdAt: FieldRef<"chats", 'DateTime'>
    readonly updatedAt: FieldRef<"chats", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * chats findUnique
   */
  export type chatsFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the chats
     */
    select?: chatsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the chats
     */
    omit?: chatsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: chatsInclude<ExtArgs> | null
    /**
     * Filter, which chats to fetch.
     */
    where: chatsWhereUniqueInput
  }

  /**
   * chats findUniqueOrThrow
   */
  export type chatsFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the chats
     */
    select?: chatsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the chats
     */
    omit?: chatsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: chatsInclude<ExtArgs> | null
    /**
     * Filter, which chats to fetch.
     */
    where: chatsWhereUniqueInput
  }

  /**
   * chats findFirst
   */
  export type chatsFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the chats
     */
    select?: chatsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the chats
     */
    omit?: chatsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: chatsInclude<ExtArgs> | null
    /**
     * Filter, which chats to fetch.
     */
    where?: chatsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of chats to fetch.
     */
    orderBy?: chatsOrderByWithRelationInput | chatsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for chats.
     */
    cursor?: chatsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` chats from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` chats.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of chats.
     */
    distinct?: ChatsScalarFieldEnum | ChatsScalarFieldEnum[]
  }

  /**
   * chats findFirstOrThrow
   */
  export type chatsFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the chats
     */
    select?: chatsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the chats
     */
    omit?: chatsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: chatsInclude<ExtArgs> | null
    /**
     * Filter, which chats to fetch.
     */
    where?: chatsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of chats to fetch.
     */
    orderBy?: chatsOrderByWithRelationInput | chatsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for chats.
     */
    cursor?: chatsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` chats from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` chats.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of chats.
     */
    distinct?: ChatsScalarFieldEnum | ChatsScalarFieldEnum[]
  }

  /**
   * chats findMany
   */
  export type chatsFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the chats
     */
    select?: chatsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the chats
     */
    omit?: chatsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: chatsInclude<ExtArgs> | null
    /**
     * Filter, which chats to fetch.
     */
    where?: chatsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of chats to fetch.
     */
    orderBy?: chatsOrderByWithRelationInput | chatsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing chats.
     */
    cursor?: chatsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` chats from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` chats.
     */
    skip?: number
    distinct?: ChatsScalarFieldEnum | ChatsScalarFieldEnum[]
  }

  /**
   * chats create
   */
  export type chatsCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the chats
     */
    select?: chatsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the chats
     */
    omit?: chatsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: chatsInclude<ExtArgs> | null
    /**
     * The data needed to create a chats.
     */
    data: XOR<chatsCreateInput, chatsUncheckedCreateInput>
  }

  /**
   * chats createMany
   */
  export type chatsCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many chats.
     */
    data: chatsCreateManyInput | chatsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * chats update
   */
  export type chatsUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the chats
     */
    select?: chatsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the chats
     */
    omit?: chatsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: chatsInclude<ExtArgs> | null
    /**
     * The data needed to update a chats.
     */
    data: XOR<chatsUpdateInput, chatsUncheckedUpdateInput>
    /**
     * Choose, which chats to update.
     */
    where: chatsWhereUniqueInput
  }

  /**
   * chats updateMany
   */
  export type chatsUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update chats.
     */
    data: XOR<chatsUpdateManyMutationInput, chatsUncheckedUpdateManyInput>
    /**
     * Filter which chats to update
     */
    where?: chatsWhereInput
    /**
     * Limit how many chats to update.
     */
    limit?: number
  }

  /**
   * chats upsert
   */
  export type chatsUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the chats
     */
    select?: chatsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the chats
     */
    omit?: chatsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: chatsInclude<ExtArgs> | null
    /**
     * The filter to search for the chats to update in case it exists.
     */
    where: chatsWhereUniqueInput
    /**
     * In case the chats found by the `where` argument doesn't exist, create a new chats with this data.
     */
    create: XOR<chatsCreateInput, chatsUncheckedCreateInput>
    /**
     * In case the chats was found with the provided `where` argument, update it with this data.
     */
    update: XOR<chatsUpdateInput, chatsUncheckedUpdateInput>
  }

  /**
   * chats delete
   */
  export type chatsDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the chats
     */
    select?: chatsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the chats
     */
    omit?: chatsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: chatsInclude<ExtArgs> | null
    /**
     * Filter which chats to delete.
     */
    where: chatsWhereUniqueInput
  }

  /**
   * chats deleteMany
   */
  export type chatsDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which chats to delete
     */
    where?: chatsWhereInput
    /**
     * Limit how many chats to delete.
     */
    limit?: number
  }

  /**
   * chats without action
   */
  export type chatsDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the chats
     */
    select?: chatsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the chats
     */
    omit?: chatsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: chatsInclude<ExtArgs> | null
  }


  /**
   * Model permissions
   */

  export type AggregatePermissions = {
    _count: PermissionsCountAggregateOutputType | null
    _avg: PermissionsAvgAggregateOutputType | null
    _sum: PermissionsSumAggregateOutputType | null
    _min: PermissionsMinAggregateOutputType | null
    _max: PermissionsMaxAggregateOutputType | null
  }

  export type PermissionsAvgAggregateOutputType = {
    id: number | null
    deletedBy: number | null
  }

  export type PermissionsSumAggregateOutputType = {
    id: number | null
    deletedBy: number | null
  }

  export type PermissionsMinAggregateOutputType = {
    id: number | null
    name: string | null
    endpoint: string | null
    method: string | null
    module: string | null
    deletedBy: number | null
    isDeleted: boolean | null
    deletedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type PermissionsMaxAggregateOutputType = {
    id: number | null
    name: string | null
    endpoint: string | null
    method: string | null
    module: string | null
    deletedBy: number | null
    isDeleted: boolean | null
    deletedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type PermissionsCountAggregateOutputType = {
    id: number
    name: number
    endpoint: number
    method: number
    module: number
    deletedBy: number
    isDeleted: number
    deletedAt: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type PermissionsAvgAggregateInputType = {
    id?: true
    deletedBy?: true
  }

  export type PermissionsSumAggregateInputType = {
    id?: true
    deletedBy?: true
  }

  export type PermissionsMinAggregateInputType = {
    id?: true
    name?: true
    endpoint?: true
    method?: true
    module?: true
    deletedBy?: true
    isDeleted?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type PermissionsMaxAggregateInputType = {
    id?: true
    name?: true
    endpoint?: true
    method?: true
    module?: true
    deletedBy?: true
    isDeleted?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type PermissionsCountAggregateInputType = {
    id?: true
    name?: true
    endpoint?: true
    method?: true
    module?: true
    deletedBy?: true
    isDeleted?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type PermissionsAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which permissions to aggregate.
     */
    where?: permissionsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of permissions to fetch.
     */
    orderBy?: permissionsOrderByWithRelationInput | permissionsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: permissionsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` permissions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` permissions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned permissions
    **/
    _count?: true | PermissionsCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PermissionsAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PermissionsSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PermissionsMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PermissionsMaxAggregateInputType
  }

  export type GetPermissionsAggregateType<T extends PermissionsAggregateArgs> = {
        [P in keyof T & keyof AggregatePermissions]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePermissions[P]>
      : GetScalarType<T[P], AggregatePermissions[P]>
  }




  export type permissionsGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: permissionsWhereInput
    orderBy?: permissionsOrderByWithAggregationInput | permissionsOrderByWithAggregationInput[]
    by: PermissionsScalarFieldEnum[] | PermissionsScalarFieldEnum
    having?: permissionsScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PermissionsCountAggregateInputType | true
    _avg?: PermissionsAvgAggregateInputType
    _sum?: PermissionsSumAggregateInputType
    _min?: PermissionsMinAggregateInputType
    _max?: PermissionsMaxAggregateInputType
  }

  export type PermissionsGroupByOutputType = {
    id: number
    name: string
    endpoint: string
    method: string
    module: string
    deletedBy: number
    isDeleted: boolean
    deletedAt: Date
    createdAt: Date
    updatedAt: Date
    _count: PermissionsCountAggregateOutputType | null
    _avg: PermissionsAvgAggregateOutputType | null
    _sum: PermissionsSumAggregateOutputType | null
    _min: PermissionsMinAggregateOutputType | null
    _max: PermissionsMaxAggregateOutputType | null
  }

  type GetPermissionsGroupByPayload<T extends permissionsGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PermissionsGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PermissionsGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PermissionsGroupByOutputType[P]>
            : GetScalarType<T[P], PermissionsGroupByOutputType[P]>
        }
      >
    >


  export type permissionsSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    endpoint?: boolean
    method?: boolean
    module?: boolean
    deletedBy?: boolean
    isDeleted?: boolean
    deletedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    rolepermission?: boolean | permissions$rolepermissionArgs<ExtArgs>
    _count?: boolean | PermissionsCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["permissions"]>



  export type permissionsSelectScalar = {
    id?: boolean
    name?: boolean
    endpoint?: boolean
    method?: boolean
    module?: boolean
    deletedBy?: boolean
    isDeleted?: boolean
    deletedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type permissionsOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "endpoint" | "method" | "module" | "deletedBy" | "isDeleted" | "deletedAt" | "createdAt" | "updatedAt", ExtArgs["result"]["permissions"]>
  export type permissionsInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    rolepermission?: boolean | permissions$rolepermissionArgs<ExtArgs>
    _count?: boolean | PermissionsCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $permissionsPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "permissions"
    objects: {
      rolepermission: Prisma.$rolepermissionPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string
      endpoint: string
      method: string
      module: string
      deletedBy: number
      isDeleted: boolean
      deletedAt: Date
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["permissions"]>
    composites: {}
  }

  type permissionsGetPayload<S extends boolean | null | undefined | permissionsDefaultArgs> = $Result.GetResult<Prisma.$permissionsPayload, S>

  type permissionsCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<permissionsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PermissionsCountAggregateInputType | true
    }

  export interface permissionsDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['permissions'], meta: { name: 'permissions' } }
    /**
     * Find zero or one Permissions that matches the filter.
     * @param {permissionsFindUniqueArgs} args - Arguments to find a Permissions
     * @example
     * // Get one Permissions
     * const permissions = await prisma.permissions.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends permissionsFindUniqueArgs>(args: SelectSubset<T, permissionsFindUniqueArgs<ExtArgs>>): Prisma__permissionsClient<$Result.GetResult<Prisma.$permissionsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Permissions that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {permissionsFindUniqueOrThrowArgs} args - Arguments to find a Permissions
     * @example
     * // Get one Permissions
     * const permissions = await prisma.permissions.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends permissionsFindUniqueOrThrowArgs>(args: SelectSubset<T, permissionsFindUniqueOrThrowArgs<ExtArgs>>): Prisma__permissionsClient<$Result.GetResult<Prisma.$permissionsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Permissions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {permissionsFindFirstArgs} args - Arguments to find a Permissions
     * @example
     * // Get one Permissions
     * const permissions = await prisma.permissions.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends permissionsFindFirstArgs>(args?: SelectSubset<T, permissionsFindFirstArgs<ExtArgs>>): Prisma__permissionsClient<$Result.GetResult<Prisma.$permissionsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Permissions that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {permissionsFindFirstOrThrowArgs} args - Arguments to find a Permissions
     * @example
     * // Get one Permissions
     * const permissions = await prisma.permissions.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends permissionsFindFirstOrThrowArgs>(args?: SelectSubset<T, permissionsFindFirstOrThrowArgs<ExtArgs>>): Prisma__permissionsClient<$Result.GetResult<Prisma.$permissionsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Permissions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {permissionsFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Permissions
     * const permissions = await prisma.permissions.findMany()
     * 
     * // Get first 10 Permissions
     * const permissions = await prisma.permissions.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const permissionsWithIdOnly = await prisma.permissions.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends permissionsFindManyArgs>(args?: SelectSubset<T, permissionsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$permissionsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Permissions.
     * @param {permissionsCreateArgs} args - Arguments to create a Permissions.
     * @example
     * // Create one Permissions
     * const Permissions = await prisma.permissions.create({
     *   data: {
     *     // ... data to create a Permissions
     *   }
     * })
     * 
     */
    create<T extends permissionsCreateArgs>(args: SelectSubset<T, permissionsCreateArgs<ExtArgs>>): Prisma__permissionsClient<$Result.GetResult<Prisma.$permissionsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Permissions.
     * @param {permissionsCreateManyArgs} args - Arguments to create many Permissions.
     * @example
     * // Create many Permissions
     * const permissions = await prisma.permissions.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends permissionsCreateManyArgs>(args?: SelectSubset<T, permissionsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Permissions.
     * @param {permissionsDeleteArgs} args - Arguments to delete one Permissions.
     * @example
     * // Delete one Permissions
     * const Permissions = await prisma.permissions.delete({
     *   where: {
     *     // ... filter to delete one Permissions
     *   }
     * })
     * 
     */
    delete<T extends permissionsDeleteArgs>(args: SelectSubset<T, permissionsDeleteArgs<ExtArgs>>): Prisma__permissionsClient<$Result.GetResult<Prisma.$permissionsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Permissions.
     * @param {permissionsUpdateArgs} args - Arguments to update one Permissions.
     * @example
     * // Update one Permissions
     * const permissions = await prisma.permissions.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends permissionsUpdateArgs>(args: SelectSubset<T, permissionsUpdateArgs<ExtArgs>>): Prisma__permissionsClient<$Result.GetResult<Prisma.$permissionsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Permissions.
     * @param {permissionsDeleteManyArgs} args - Arguments to filter Permissions to delete.
     * @example
     * // Delete a few Permissions
     * const { count } = await prisma.permissions.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends permissionsDeleteManyArgs>(args?: SelectSubset<T, permissionsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Permissions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {permissionsUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Permissions
     * const permissions = await prisma.permissions.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends permissionsUpdateManyArgs>(args: SelectSubset<T, permissionsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Permissions.
     * @param {permissionsUpsertArgs} args - Arguments to update or create a Permissions.
     * @example
     * // Update or create a Permissions
     * const permissions = await prisma.permissions.upsert({
     *   create: {
     *     // ... data to create a Permissions
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Permissions we want to update
     *   }
     * })
     */
    upsert<T extends permissionsUpsertArgs>(args: SelectSubset<T, permissionsUpsertArgs<ExtArgs>>): Prisma__permissionsClient<$Result.GetResult<Prisma.$permissionsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Permissions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {permissionsCountArgs} args - Arguments to filter Permissions to count.
     * @example
     * // Count the number of Permissions
     * const count = await prisma.permissions.count({
     *   where: {
     *     // ... the filter for the Permissions we want to count
     *   }
     * })
    **/
    count<T extends permissionsCountArgs>(
      args?: Subset<T, permissionsCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PermissionsCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Permissions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PermissionsAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PermissionsAggregateArgs>(args: Subset<T, PermissionsAggregateArgs>): Prisma.PrismaPromise<GetPermissionsAggregateType<T>>

    /**
     * Group by Permissions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {permissionsGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends permissionsGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: permissionsGroupByArgs['orderBy'] }
        : { orderBy?: permissionsGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, permissionsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPermissionsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the permissions model
   */
  readonly fields: permissionsFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for permissions.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__permissionsClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    rolepermission<T extends permissions$rolepermissionArgs<ExtArgs> = {}>(args?: Subset<T, permissions$rolepermissionArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$rolepermissionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the permissions model
   */
  interface permissionsFieldRefs {
    readonly id: FieldRef<"permissions", 'Int'>
    readonly name: FieldRef<"permissions", 'String'>
    readonly endpoint: FieldRef<"permissions", 'String'>
    readonly method: FieldRef<"permissions", 'String'>
    readonly module: FieldRef<"permissions", 'String'>
    readonly deletedBy: FieldRef<"permissions", 'Int'>
    readonly isDeleted: FieldRef<"permissions", 'Boolean'>
    readonly deletedAt: FieldRef<"permissions", 'DateTime'>
    readonly createdAt: FieldRef<"permissions", 'DateTime'>
    readonly updatedAt: FieldRef<"permissions", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * permissions findUnique
   */
  export type permissionsFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the permissions
     */
    select?: permissionsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the permissions
     */
    omit?: permissionsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: permissionsInclude<ExtArgs> | null
    /**
     * Filter, which permissions to fetch.
     */
    where: permissionsWhereUniqueInput
  }

  /**
   * permissions findUniqueOrThrow
   */
  export type permissionsFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the permissions
     */
    select?: permissionsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the permissions
     */
    omit?: permissionsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: permissionsInclude<ExtArgs> | null
    /**
     * Filter, which permissions to fetch.
     */
    where: permissionsWhereUniqueInput
  }

  /**
   * permissions findFirst
   */
  export type permissionsFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the permissions
     */
    select?: permissionsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the permissions
     */
    omit?: permissionsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: permissionsInclude<ExtArgs> | null
    /**
     * Filter, which permissions to fetch.
     */
    where?: permissionsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of permissions to fetch.
     */
    orderBy?: permissionsOrderByWithRelationInput | permissionsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for permissions.
     */
    cursor?: permissionsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` permissions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` permissions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of permissions.
     */
    distinct?: PermissionsScalarFieldEnum | PermissionsScalarFieldEnum[]
  }

  /**
   * permissions findFirstOrThrow
   */
  export type permissionsFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the permissions
     */
    select?: permissionsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the permissions
     */
    omit?: permissionsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: permissionsInclude<ExtArgs> | null
    /**
     * Filter, which permissions to fetch.
     */
    where?: permissionsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of permissions to fetch.
     */
    orderBy?: permissionsOrderByWithRelationInput | permissionsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for permissions.
     */
    cursor?: permissionsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` permissions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` permissions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of permissions.
     */
    distinct?: PermissionsScalarFieldEnum | PermissionsScalarFieldEnum[]
  }

  /**
   * permissions findMany
   */
  export type permissionsFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the permissions
     */
    select?: permissionsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the permissions
     */
    omit?: permissionsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: permissionsInclude<ExtArgs> | null
    /**
     * Filter, which permissions to fetch.
     */
    where?: permissionsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of permissions to fetch.
     */
    orderBy?: permissionsOrderByWithRelationInput | permissionsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing permissions.
     */
    cursor?: permissionsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` permissions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` permissions.
     */
    skip?: number
    distinct?: PermissionsScalarFieldEnum | PermissionsScalarFieldEnum[]
  }

  /**
   * permissions create
   */
  export type permissionsCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the permissions
     */
    select?: permissionsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the permissions
     */
    omit?: permissionsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: permissionsInclude<ExtArgs> | null
    /**
     * The data needed to create a permissions.
     */
    data: XOR<permissionsCreateInput, permissionsUncheckedCreateInput>
  }

  /**
   * permissions createMany
   */
  export type permissionsCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many permissions.
     */
    data: permissionsCreateManyInput | permissionsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * permissions update
   */
  export type permissionsUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the permissions
     */
    select?: permissionsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the permissions
     */
    omit?: permissionsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: permissionsInclude<ExtArgs> | null
    /**
     * The data needed to update a permissions.
     */
    data: XOR<permissionsUpdateInput, permissionsUncheckedUpdateInput>
    /**
     * Choose, which permissions to update.
     */
    where: permissionsWhereUniqueInput
  }

  /**
   * permissions updateMany
   */
  export type permissionsUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update permissions.
     */
    data: XOR<permissionsUpdateManyMutationInput, permissionsUncheckedUpdateManyInput>
    /**
     * Filter which permissions to update
     */
    where?: permissionsWhereInput
    /**
     * Limit how many permissions to update.
     */
    limit?: number
  }

  /**
   * permissions upsert
   */
  export type permissionsUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the permissions
     */
    select?: permissionsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the permissions
     */
    omit?: permissionsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: permissionsInclude<ExtArgs> | null
    /**
     * The filter to search for the permissions to update in case it exists.
     */
    where: permissionsWhereUniqueInput
    /**
     * In case the permissions found by the `where` argument doesn't exist, create a new permissions with this data.
     */
    create: XOR<permissionsCreateInput, permissionsUncheckedCreateInput>
    /**
     * In case the permissions was found with the provided `where` argument, update it with this data.
     */
    update: XOR<permissionsUpdateInput, permissionsUncheckedUpdateInput>
  }

  /**
   * permissions delete
   */
  export type permissionsDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the permissions
     */
    select?: permissionsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the permissions
     */
    omit?: permissionsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: permissionsInclude<ExtArgs> | null
    /**
     * Filter which permissions to delete.
     */
    where: permissionsWhereUniqueInput
  }

  /**
   * permissions deleteMany
   */
  export type permissionsDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which permissions to delete
     */
    where?: permissionsWhereInput
    /**
     * Limit how many permissions to delete.
     */
    limit?: number
  }

  /**
   * permissions.rolepermission
   */
  export type permissions$rolepermissionArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the rolepermission
     */
    select?: rolepermissionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the rolepermission
     */
    omit?: rolepermissionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: rolepermissionInclude<ExtArgs> | null
    where?: rolepermissionWhereInput
    orderBy?: rolepermissionOrderByWithRelationInput | rolepermissionOrderByWithRelationInput[]
    cursor?: rolepermissionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RolepermissionScalarFieldEnum | RolepermissionScalarFieldEnum[]
  }

  /**
   * permissions without action
   */
  export type permissionsDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the permissions
     */
    select?: permissionsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the permissions
     */
    omit?: permissionsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: permissionsInclude<ExtArgs> | null
  }


  /**
   * Model rolepermission
   */

  export type AggregateRolepermission = {
    _count: RolepermissionCountAggregateOutputType | null
    _avg: RolepermissionAvgAggregateOutputType | null
    _sum: RolepermissionSumAggregateOutputType | null
    _min: RolepermissionMinAggregateOutputType | null
    _max: RolepermissionMaxAggregateOutputType | null
  }

  export type RolepermissionAvgAggregateOutputType = {
    id: number | null
    roleId: number | null
    permissionId: number | null
    deletedBy: number | null
  }

  export type RolepermissionSumAggregateOutputType = {
    id: number | null
    roleId: number | null
    permissionId: number | null
    deletedBy: number | null
  }

  export type RolepermissionMinAggregateOutputType = {
    id: number | null
    roleId: number | null
    permissionId: number | null
    isActive: boolean | null
    deletedBy: number | null
    isDeleted: boolean | null
    deletedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type RolepermissionMaxAggregateOutputType = {
    id: number | null
    roleId: number | null
    permissionId: number | null
    isActive: boolean | null
    deletedBy: number | null
    isDeleted: boolean | null
    deletedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type RolepermissionCountAggregateOutputType = {
    id: number
    roleId: number
    permissionId: number
    isActive: number
    deletedBy: number
    isDeleted: number
    deletedAt: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type RolepermissionAvgAggregateInputType = {
    id?: true
    roleId?: true
    permissionId?: true
    deletedBy?: true
  }

  export type RolepermissionSumAggregateInputType = {
    id?: true
    roleId?: true
    permissionId?: true
    deletedBy?: true
  }

  export type RolepermissionMinAggregateInputType = {
    id?: true
    roleId?: true
    permissionId?: true
    isActive?: true
    deletedBy?: true
    isDeleted?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type RolepermissionMaxAggregateInputType = {
    id?: true
    roleId?: true
    permissionId?: true
    isActive?: true
    deletedBy?: true
    isDeleted?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type RolepermissionCountAggregateInputType = {
    id?: true
    roleId?: true
    permissionId?: true
    isActive?: true
    deletedBy?: true
    isDeleted?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type RolepermissionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which rolepermission to aggregate.
     */
    where?: rolepermissionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of rolepermissions to fetch.
     */
    orderBy?: rolepermissionOrderByWithRelationInput | rolepermissionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: rolepermissionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` rolepermissions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` rolepermissions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned rolepermissions
    **/
    _count?: true | RolepermissionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: RolepermissionAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: RolepermissionSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: RolepermissionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: RolepermissionMaxAggregateInputType
  }

  export type GetRolepermissionAggregateType<T extends RolepermissionAggregateArgs> = {
        [P in keyof T & keyof AggregateRolepermission]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRolepermission[P]>
      : GetScalarType<T[P], AggregateRolepermission[P]>
  }




  export type rolepermissionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: rolepermissionWhereInput
    orderBy?: rolepermissionOrderByWithAggregationInput | rolepermissionOrderByWithAggregationInput[]
    by: RolepermissionScalarFieldEnum[] | RolepermissionScalarFieldEnum
    having?: rolepermissionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: RolepermissionCountAggregateInputType | true
    _avg?: RolepermissionAvgAggregateInputType
    _sum?: RolepermissionSumAggregateInputType
    _min?: RolepermissionMinAggregateInputType
    _max?: RolepermissionMaxAggregateInputType
  }

  export type RolepermissionGroupByOutputType = {
    id: number
    roleId: number
    permissionId: number
    isActive: boolean | null
    deletedBy: number
    isDeleted: boolean
    deletedAt: Date | null
    createdAt: Date
    updatedAt: Date
    _count: RolepermissionCountAggregateOutputType | null
    _avg: RolepermissionAvgAggregateOutputType | null
    _sum: RolepermissionSumAggregateOutputType | null
    _min: RolepermissionMinAggregateOutputType | null
    _max: RolepermissionMaxAggregateOutputType | null
  }

  type GetRolepermissionGroupByPayload<T extends rolepermissionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<RolepermissionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof RolepermissionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RolepermissionGroupByOutputType[P]>
            : GetScalarType<T[P], RolepermissionGroupByOutputType[P]>
        }
      >
    >


  export type rolepermissionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    roleId?: boolean
    permissionId?: boolean
    isActive?: boolean
    deletedBy?: boolean
    isDeleted?: boolean
    deletedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    roles?: boolean | rolesDefaultArgs<ExtArgs>
    permissions?: boolean | permissionsDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["rolepermission"]>



  export type rolepermissionSelectScalar = {
    id?: boolean
    roleId?: boolean
    permissionId?: boolean
    isActive?: boolean
    deletedBy?: boolean
    isDeleted?: boolean
    deletedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type rolepermissionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "roleId" | "permissionId" | "isActive" | "deletedBy" | "isDeleted" | "deletedAt" | "createdAt" | "updatedAt", ExtArgs["result"]["rolepermission"]>
  export type rolepermissionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    roles?: boolean | rolesDefaultArgs<ExtArgs>
    permissions?: boolean | permissionsDefaultArgs<ExtArgs>
  }

  export type $rolepermissionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "rolepermission"
    objects: {
      roles: Prisma.$rolesPayload<ExtArgs>
      permissions: Prisma.$permissionsPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      roleId: number
      permissionId: number
      isActive: boolean | null
      deletedBy: number
      isDeleted: boolean
      deletedAt: Date | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["rolepermission"]>
    composites: {}
  }

  type rolepermissionGetPayload<S extends boolean | null | undefined | rolepermissionDefaultArgs> = $Result.GetResult<Prisma.$rolepermissionPayload, S>

  type rolepermissionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<rolepermissionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: RolepermissionCountAggregateInputType | true
    }

  export interface rolepermissionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['rolepermission'], meta: { name: 'rolepermission' } }
    /**
     * Find zero or one Rolepermission that matches the filter.
     * @param {rolepermissionFindUniqueArgs} args - Arguments to find a Rolepermission
     * @example
     * // Get one Rolepermission
     * const rolepermission = await prisma.rolepermission.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends rolepermissionFindUniqueArgs>(args: SelectSubset<T, rolepermissionFindUniqueArgs<ExtArgs>>): Prisma__rolepermissionClient<$Result.GetResult<Prisma.$rolepermissionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Rolepermission that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {rolepermissionFindUniqueOrThrowArgs} args - Arguments to find a Rolepermission
     * @example
     * // Get one Rolepermission
     * const rolepermission = await prisma.rolepermission.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends rolepermissionFindUniqueOrThrowArgs>(args: SelectSubset<T, rolepermissionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__rolepermissionClient<$Result.GetResult<Prisma.$rolepermissionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Rolepermission that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {rolepermissionFindFirstArgs} args - Arguments to find a Rolepermission
     * @example
     * // Get one Rolepermission
     * const rolepermission = await prisma.rolepermission.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends rolepermissionFindFirstArgs>(args?: SelectSubset<T, rolepermissionFindFirstArgs<ExtArgs>>): Prisma__rolepermissionClient<$Result.GetResult<Prisma.$rolepermissionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Rolepermission that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {rolepermissionFindFirstOrThrowArgs} args - Arguments to find a Rolepermission
     * @example
     * // Get one Rolepermission
     * const rolepermission = await prisma.rolepermission.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends rolepermissionFindFirstOrThrowArgs>(args?: SelectSubset<T, rolepermissionFindFirstOrThrowArgs<ExtArgs>>): Prisma__rolepermissionClient<$Result.GetResult<Prisma.$rolepermissionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Rolepermissions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {rolepermissionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Rolepermissions
     * const rolepermissions = await prisma.rolepermission.findMany()
     * 
     * // Get first 10 Rolepermissions
     * const rolepermissions = await prisma.rolepermission.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const rolepermissionWithIdOnly = await prisma.rolepermission.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends rolepermissionFindManyArgs>(args?: SelectSubset<T, rolepermissionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$rolepermissionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Rolepermission.
     * @param {rolepermissionCreateArgs} args - Arguments to create a Rolepermission.
     * @example
     * // Create one Rolepermission
     * const Rolepermission = await prisma.rolepermission.create({
     *   data: {
     *     // ... data to create a Rolepermission
     *   }
     * })
     * 
     */
    create<T extends rolepermissionCreateArgs>(args: SelectSubset<T, rolepermissionCreateArgs<ExtArgs>>): Prisma__rolepermissionClient<$Result.GetResult<Prisma.$rolepermissionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Rolepermissions.
     * @param {rolepermissionCreateManyArgs} args - Arguments to create many Rolepermissions.
     * @example
     * // Create many Rolepermissions
     * const rolepermission = await prisma.rolepermission.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends rolepermissionCreateManyArgs>(args?: SelectSubset<T, rolepermissionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Rolepermission.
     * @param {rolepermissionDeleteArgs} args - Arguments to delete one Rolepermission.
     * @example
     * // Delete one Rolepermission
     * const Rolepermission = await prisma.rolepermission.delete({
     *   where: {
     *     // ... filter to delete one Rolepermission
     *   }
     * })
     * 
     */
    delete<T extends rolepermissionDeleteArgs>(args: SelectSubset<T, rolepermissionDeleteArgs<ExtArgs>>): Prisma__rolepermissionClient<$Result.GetResult<Prisma.$rolepermissionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Rolepermission.
     * @param {rolepermissionUpdateArgs} args - Arguments to update one Rolepermission.
     * @example
     * // Update one Rolepermission
     * const rolepermission = await prisma.rolepermission.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends rolepermissionUpdateArgs>(args: SelectSubset<T, rolepermissionUpdateArgs<ExtArgs>>): Prisma__rolepermissionClient<$Result.GetResult<Prisma.$rolepermissionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Rolepermissions.
     * @param {rolepermissionDeleteManyArgs} args - Arguments to filter Rolepermissions to delete.
     * @example
     * // Delete a few Rolepermissions
     * const { count } = await prisma.rolepermission.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends rolepermissionDeleteManyArgs>(args?: SelectSubset<T, rolepermissionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Rolepermissions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {rolepermissionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Rolepermissions
     * const rolepermission = await prisma.rolepermission.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends rolepermissionUpdateManyArgs>(args: SelectSubset<T, rolepermissionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Rolepermission.
     * @param {rolepermissionUpsertArgs} args - Arguments to update or create a Rolepermission.
     * @example
     * // Update or create a Rolepermission
     * const rolepermission = await prisma.rolepermission.upsert({
     *   create: {
     *     // ... data to create a Rolepermission
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Rolepermission we want to update
     *   }
     * })
     */
    upsert<T extends rolepermissionUpsertArgs>(args: SelectSubset<T, rolepermissionUpsertArgs<ExtArgs>>): Prisma__rolepermissionClient<$Result.GetResult<Prisma.$rolepermissionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Rolepermissions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {rolepermissionCountArgs} args - Arguments to filter Rolepermissions to count.
     * @example
     * // Count the number of Rolepermissions
     * const count = await prisma.rolepermission.count({
     *   where: {
     *     // ... the filter for the Rolepermissions we want to count
     *   }
     * })
    **/
    count<T extends rolepermissionCountArgs>(
      args?: Subset<T, rolepermissionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], RolepermissionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Rolepermission.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RolepermissionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends RolepermissionAggregateArgs>(args: Subset<T, RolepermissionAggregateArgs>): Prisma.PrismaPromise<GetRolepermissionAggregateType<T>>

    /**
     * Group by Rolepermission.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {rolepermissionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends rolepermissionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: rolepermissionGroupByArgs['orderBy'] }
        : { orderBy?: rolepermissionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, rolepermissionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRolepermissionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the rolepermission model
   */
  readonly fields: rolepermissionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for rolepermission.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__rolepermissionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    roles<T extends rolesDefaultArgs<ExtArgs> = {}>(args?: Subset<T, rolesDefaultArgs<ExtArgs>>): Prisma__rolesClient<$Result.GetResult<Prisma.$rolesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    permissions<T extends permissionsDefaultArgs<ExtArgs> = {}>(args?: Subset<T, permissionsDefaultArgs<ExtArgs>>): Prisma__permissionsClient<$Result.GetResult<Prisma.$permissionsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the rolepermission model
   */
  interface rolepermissionFieldRefs {
    readonly id: FieldRef<"rolepermission", 'Int'>
    readonly roleId: FieldRef<"rolepermission", 'Int'>
    readonly permissionId: FieldRef<"rolepermission", 'Int'>
    readonly isActive: FieldRef<"rolepermission", 'Boolean'>
    readonly deletedBy: FieldRef<"rolepermission", 'Int'>
    readonly isDeleted: FieldRef<"rolepermission", 'Boolean'>
    readonly deletedAt: FieldRef<"rolepermission", 'DateTime'>
    readonly createdAt: FieldRef<"rolepermission", 'DateTime'>
    readonly updatedAt: FieldRef<"rolepermission", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * rolepermission findUnique
   */
  export type rolepermissionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the rolepermission
     */
    select?: rolepermissionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the rolepermission
     */
    omit?: rolepermissionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: rolepermissionInclude<ExtArgs> | null
    /**
     * Filter, which rolepermission to fetch.
     */
    where: rolepermissionWhereUniqueInput
  }

  /**
   * rolepermission findUniqueOrThrow
   */
  export type rolepermissionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the rolepermission
     */
    select?: rolepermissionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the rolepermission
     */
    omit?: rolepermissionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: rolepermissionInclude<ExtArgs> | null
    /**
     * Filter, which rolepermission to fetch.
     */
    where: rolepermissionWhereUniqueInput
  }

  /**
   * rolepermission findFirst
   */
  export type rolepermissionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the rolepermission
     */
    select?: rolepermissionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the rolepermission
     */
    omit?: rolepermissionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: rolepermissionInclude<ExtArgs> | null
    /**
     * Filter, which rolepermission to fetch.
     */
    where?: rolepermissionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of rolepermissions to fetch.
     */
    orderBy?: rolepermissionOrderByWithRelationInput | rolepermissionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for rolepermissions.
     */
    cursor?: rolepermissionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` rolepermissions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` rolepermissions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of rolepermissions.
     */
    distinct?: RolepermissionScalarFieldEnum | RolepermissionScalarFieldEnum[]
  }

  /**
   * rolepermission findFirstOrThrow
   */
  export type rolepermissionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the rolepermission
     */
    select?: rolepermissionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the rolepermission
     */
    omit?: rolepermissionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: rolepermissionInclude<ExtArgs> | null
    /**
     * Filter, which rolepermission to fetch.
     */
    where?: rolepermissionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of rolepermissions to fetch.
     */
    orderBy?: rolepermissionOrderByWithRelationInput | rolepermissionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for rolepermissions.
     */
    cursor?: rolepermissionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` rolepermissions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` rolepermissions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of rolepermissions.
     */
    distinct?: RolepermissionScalarFieldEnum | RolepermissionScalarFieldEnum[]
  }

  /**
   * rolepermission findMany
   */
  export type rolepermissionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the rolepermission
     */
    select?: rolepermissionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the rolepermission
     */
    omit?: rolepermissionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: rolepermissionInclude<ExtArgs> | null
    /**
     * Filter, which rolepermissions to fetch.
     */
    where?: rolepermissionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of rolepermissions to fetch.
     */
    orderBy?: rolepermissionOrderByWithRelationInput | rolepermissionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing rolepermissions.
     */
    cursor?: rolepermissionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` rolepermissions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` rolepermissions.
     */
    skip?: number
    distinct?: RolepermissionScalarFieldEnum | RolepermissionScalarFieldEnum[]
  }

  /**
   * rolepermission create
   */
  export type rolepermissionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the rolepermission
     */
    select?: rolepermissionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the rolepermission
     */
    omit?: rolepermissionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: rolepermissionInclude<ExtArgs> | null
    /**
     * The data needed to create a rolepermission.
     */
    data: XOR<rolepermissionCreateInput, rolepermissionUncheckedCreateInput>
  }

  /**
   * rolepermission createMany
   */
  export type rolepermissionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many rolepermissions.
     */
    data: rolepermissionCreateManyInput | rolepermissionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * rolepermission update
   */
  export type rolepermissionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the rolepermission
     */
    select?: rolepermissionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the rolepermission
     */
    omit?: rolepermissionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: rolepermissionInclude<ExtArgs> | null
    /**
     * The data needed to update a rolepermission.
     */
    data: XOR<rolepermissionUpdateInput, rolepermissionUncheckedUpdateInput>
    /**
     * Choose, which rolepermission to update.
     */
    where: rolepermissionWhereUniqueInput
  }

  /**
   * rolepermission updateMany
   */
  export type rolepermissionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update rolepermissions.
     */
    data: XOR<rolepermissionUpdateManyMutationInput, rolepermissionUncheckedUpdateManyInput>
    /**
     * Filter which rolepermissions to update
     */
    where?: rolepermissionWhereInput
    /**
     * Limit how many rolepermissions to update.
     */
    limit?: number
  }

  /**
   * rolepermission upsert
   */
  export type rolepermissionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the rolepermission
     */
    select?: rolepermissionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the rolepermission
     */
    omit?: rolepermissionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: rolepermissionInclude<ExtArgs> | null
    /**
     * The filter to search for the rolepermission to update in case it exists.
     */
    where: rolepermissionWhereUniqueInput
    /**
     * In case the rolepermission found by the `where` argument doesn't exist, create a new rolepermission with this data.
     */
    create: XOR<rolepermissionCreateInput, rolepermissionUncheckedCreateInput>
    /**
     * In case the rolepermission was found with the provided `where` argument, update it with this data.
     */
    update: XOR<rolepermissionUpdateInput, rolepermissionUncheckedUpdateInput>
  }

  /**
   * rolepermission delete
   */
  export type rolepermissionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the rolepermission
     */
    select?: rolepermissionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the rolepermission
     */
    omit?: rolepermissionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: rolepermissionInclude<ExtArgs> | null
    /**
     * Filter which rolepermission to delete.
     */
    where: rolepermissionWhereUniqueInput
  }

  /**
   * rolepermission deleteMany
   */
  export type rolepermissionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which rolepermissions to delete
     */
    where?: rolepermissionWhereInput
    /**
     * Limit how many rolepermissions to delete.
     */
    limit?: number
  }

  /**
   * rolepermission without action
   */
  export type rolepermissionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the rolepermission
     */
    select?: rolepermissionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the rolepermission
     */
    omit?: rolepermissionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: rolepermissionInclude<ExtArgs> | null
  }


  /**
   * Model roles
   */

  export type AggregateRoles = {
    _count: RolesCountAggregateOutputType | null
    _avg: RolesAvgAggregateOutputType | null
    _sum: RolesSumAggregateOutputType | null
    _min: RolesMinAggregateOutputType | null
    _max: RolesMaxAggregateOutputType | null
  }

  export type RolesAvgAggregateOutputType = {
    id: number | null
    deletedBy: number | null
  }

  export type RolesSumAggregateOutputType = {
    id: number | null
    deletedBy: number | null
  }

  export type RolesMinAggregateOutputType = {
    id: number | null
    name: string | null
    description: string | null
    isActive: boolean | null
    deletedBy: number | null
    isDeleted: boolean | null
    deletedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type RolesMaxAggregateOutputType = {
    id: number | null
    name: string | null
    description: string | null
    isActive: boolean | null
    deletedBy: number | null
    isDeleted: boolean | null
    deletedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type RolesCountAggregateOutputType = {
    id: number
    name: number
    description: number
    isActive: number
    deletedBy: number
    isDeleted: number
    deletedAt: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type RolesAvgAggregateInputType = {
    id?: true
    deletedBy?: true
  }

  export type RolesSumAggregateInputType = {
    id?: true
    deletedBy?: true
  }

  export type RolesMinAggregateInputType = {
    id?: true
    name?: true
    description?: true
    isActive?: true
    deletedBy?: true
    isDeleted?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type RolesMaxAggregateInputType = {
    id?: true
    name?: true
    description?: true
    isActive?: true
    deletedBy?: true
    isDeleted?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type RolesCountAggregateInputType = {
    id?: true
    name?: true
    description?: true
    isActive?: true
    deletedBy?: true
    isDeleted?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type RolesAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which roles to aggregate.
     */
    where?: rolesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of roles to fetch.
     */
    orderBy?: rolesOrderByWithRelationInput | rolesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: rolesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` roles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` roles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned roles
    **/
    _count?: true | RolesCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: RolesAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: RolesSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: RolesMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: RolesMaxAggregateInputType
  }

  export type GetRolesAggregateType<T extends RolesAggregateArgs> = {
        [P in keyof T & keyof AggregateRoles]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRoles[P]>
      : GetScalarType<T[P], AggregateRoles[P]>
  }




  export type rolesGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: rolesWhereInput
    orderBy?: rolesOrderByWithAggregationInput | rolesOrderByWithAggregationInput[]
    by: RolesScalarFieldEnum[] | RolesScalarFieldEnum
    having?: rolesScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: RolesCountAggregateInputType | true
    _avg?: RolesAvgAggregateInputType
    _sum?: RolesSumAggregateInputType
    _min?: RolesMinAggregateInputType
    _max?: RolesMaxAggregateInputType
  }

  export type RolesGroupByOutputType = {
    id: number
    name: string | null
    description: string | null
    isActive: boolean | null
    deletedBy: number
    isDeleted: boolean
    deletedAt: Date | null
    createdAt: Date
    updatedAt: Date
    _count: RolesCountAggregateOutputType | null
    _avg: RolesAvgAggregateOutputType | null
    _sum: RolesSumAggregateOutputType | null
    _min: RolesMinAggregateOutputType | null
    _max: RolesMaxAggregateOutputType | null
  }

  type GetRolesGroupByPayload<T extends rolesGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<RolesGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof RolesGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RolesGroupByOutputType[P]>
            : GetScalarType<T[P], RolesGroupByOutputType[P]>
        }
      >
    >


  export type rolesSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    description?: boolean
    isActive?: boolean
    deletedBy?: boolean
    isDeleted?: boolean
    deletedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    rolepermission?: boolean | roles$rolepermissionArgs<ExtArgs>
    users?: boolean | roles$usersArgs<ExtArgs>
    _count?: boolean | RolesCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["roles"]>



  export type rolesSelectScalar = {
    id?: boolean
    name?: boolean
    description?: boolean
    isActive?: boolean
    deletedBy?: boolean
    isDeleted?: boolean
    deletedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type rolesOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "description" | "isActive" | "deletedBy" | "isDeleted" | "deletedAt" | "createdAt" | "updatedAt", ExtArgs["result"]["roles"]>
  export type rolesInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    rolepermission?: boolean | roles$rolepermissionArgs<ExtArgs>
    users?: boolean | roles$usersArgs<ExtArgs>
    _count?: boolean | RolesCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $rolesPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "roles"
    objects: {
      rolepermission: Prisma.$rolepermissionPayload<ExtArgs>[]
      users: Prisma.$usersPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string | null
      description: string | null
      isActive: boolean | null
      deletedBy: number
      isDeleted: boolean
      deletedAt: Date | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["roles"]>
    composites: {}
  }

  type rolesGetPayload<S extends boolean | null | undefined | rolesDefaultArgs> = $Result.GetResult<Prisma.$rolesPayload, S>

  type rolesCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<rolesFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: RolesCountAggregateInputType | true
    }

  export interface rolesDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['roles'], meta: { name: 'roles' } }
    /**
     * Find zero or one Roles that matches the filter.
     * @param {rolesFindUniqueArgs} args - Arguments to find a Roles
     * @example
     * // Get one Roles
     * const roles = await prisma.roles.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends rolesFindUniqueArgs>(args: SelectSubset<T, rolesFindUniqueArgs<ExtArgs>>): Prisma__rolesClient<$Result.GetResult<Prisma.$rolesPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Roles that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {rolesFindUniqueOrThrowArgs} args - Arguments to find a Roles
     * @example
     * // Get one Roles
     * const roles = await prisma.roles.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends rolesFindUniqueOrThrowArgs>(args: SelectSubset<T, rolesFindUniqueOrThrowArgs<ExtArgs>>): Prisma__rolesClient<$Result.GetResult<Prisma.$rolesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Roles that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {rolesFindFirstArgs} args - Arguments to find a Roles
     * @example
     * // Get one Roles
     * const roles = await prisma.roles.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends rolesFindFirstArgs>(args?: SelectSubset<T, rolesFindFirstArgs<ExtArgs>>): Prisma__rolesClient<$Result.GetResult<Prisma.$rolesPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Roles that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {rolesFindFirstOrThrowArgs} args - Arguments to find a Roles
     * @example
     * // Get one Roles
     * const roles = await prisma.roles.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends rolesFindFirstOrThrowArgs>(args?: SelectSubset<T, rolesFindFirstOrThrowArgs<ExtArgs>>): Prisma__rolesClient<$Result.GetResult<Prisma.$rolesPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Roles that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {rolesFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Roles
     * const roles = await prisma.roles.findMany()
     * 
     * // Get first 10 Roles
     * const roles = await prisma.roles.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const rolesWithIdOnly = await prisma.roles.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends rolesFindManyArgs>(args?: SelectSubset<T, rolesFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$rolesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Roles.
     * @param {rolesCreateArgs} args - Arguments to create a Roles.
     * @example
     * // Create one Roles
     * const Roles = await prisma.roles.create({
     *   data: {
     *     // ... data to create a Roles
     *   }
     * })
     * 
     */
    create<T extends rolesCreateArgs>(args: SelectSubset<T, rolesCreateArgs<ExtArgs>>): Prisma__rolesClient<$Result.GetResult<Prisma.$rolesPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Roles.
     * @param {rolesCreateManyArgs} args - Arguments to create many Roles.
     * @example
     * // Create many Roles
     * const roles = await prisma.roles.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends rolesCreateManyArgs>(args?: SelectSubset<T, rolesCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Roles.
     * @param {rolesDeleteArgs} args - Arguments to delete one Roles.
     * @example
     * // Delete one Roles
     * const Roles = await prisma.roles.delete({
     *   where: {
     *     // ... filter to delete one Roles
     *   }
     * })
     * 
     */
    delete<T extends rolesDeleteArgs>(args: SelectSubset<T, rolesDeleteArgs<ExtArgs>>): Prisma__rolesClient<$Result.GetResult<Prisma.$rolesPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Roles.
     * @param {rolesUpdateArgs} args - Arguments to update one Roles.
     * @example
     * // Update one Roles
     * const roles = await prisma.roles.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends rolesUpdateArgs>(args: SelectSubset<T, rolesUpdateArgs<ExtArgs>>): Prisma__rolesClient<$Result.GetResult<Prisma.$rolesPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Roles.
     * @param {rolesDeleteManyArgs} args - Arguments to filter Roles to delete.
     * @example
     * // Delete a few Roles
     * const { count } = await prisma.roles.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends rolesDeleteManyArgs>(args?: SelectSubset<T, rolesDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Roles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {rolesUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Roles
     * const roles = await prisma.roles.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends rolesUpdateManyArgs>(args: SelectSubset<T, rolesUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Roles.
     * @param {rolesUpsertArgs} args - Arguments to update or create a Roles.
     * @example
     * // Update or create a Roles
     * const roles = await prisma.roles.upsert({
     *   create: {
     *     // ... data to create a Roles
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Roles we want to update
     *   }
     * })
     */
    upsert<T extends rolesUpsertArgs>(args: SelectSubset<T, rolesUpsertArgs<ExtArgs>>): Prisma__rolesClient<$Result.GetResult<Prisma.$rolesPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Roles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {rolesCountArgs} args - Arguments to filter Roles to count.
     * @example
     * // Count the number of Roles
     * const count = await prisma.roles.count({
     *   where: {
     *     // ... the filter for the Roles we want to count
     *   }
     * })
    **/
    count<T extends rolesCountArgs>(
      args?: Subset<T, rolesCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], RolesCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Roles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RolesAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends RolesAggregateArgs>(args: Subset<T, RolesAggregateArgs>): Prisma.PrismaPromise<GetRolesAggregateType<T>>

    /**
     * Group by Roles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {rolesGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends rolesGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: rolesGroupByArgs['orderBy'] }
        : { orderBy?: rolesGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, rolesGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRolesGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the roles model
   */
  readonly fields: rolesFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for roles.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__rolesClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    rolepermission<T extends roles$rolepermissionArgs<ExtArgs> = {}>(args?: Subset<T, roles$rolepermissionArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$rolepermissionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    users<T extends roles$usersArgs<ExtArgs> = {}>(args?: Subset<T, roles$usersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the roles model
   */
  interface rolesFieldRefs {
    readonly id: FieldRef<"roles", 'Int'>
    readonly name: FieldRef<"roles", 'String'>
    readonly description: FieldRef<"roles", 'String'>
    readonly isActive: FieldRef<"roles", 'Boolean'>
    readonly deletedBy: FieldRef<"roles", 'Int'>
    readonly isDeleted: FieldRef<"roles", 'Boolean'>
    readonly deletedAt: FieldRef<"roles", 'DateTime'>
    readonly createdAt: FieldRef<"roles", 'DateTime'>
    readonly updatedAt: FieldRef<"roles", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * roles findUnique
   */
  export type rolesFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the roles
     */
    select?: rolesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the roles
     */
    omit?: rolesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: rolesInclude<ExtArgs> | null
    /**
     * Filter, which roles to fetch.
     */
    where: rolesWhereUniqueInput
  }

  /**
   * roles findUniqueOrThrow
   */
  export type rolesFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the roles
     */
    select?: rolesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the roles
     */
    omit?: rolesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: rolesInclude<ExtArgs> | null
    /**
     * Filter, which roles to fetch.
     */
    where: rolesWhereUniqueInput
  }

  /**
   * roles findFirst
   */
  export type rolesFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the roles
     */
    select?: rolesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the roles
     */
    omit?: rolesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: rolesInclude<ExtArgs> | null
    /**
     * Filter, which roles to fetch.
     */
    where?: rolesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of roles to fetch.
     */
    orderBy?: rolesOrderByWithRelationInput | rolesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for roles.
     */
    cursor?: rolesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` roles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` roles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of roles.
     */
    distinct?: RolesScalarFieldEnum | RolesScalarFieldEnum[]
  }

  /**
   * roles findFirstOrThrow
   */
  export type rolesFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the roles
     */
    select?: rolesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the roles
     */
    omit?: rolesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: rolesInclude<ExtArgs> | null
    /**
     * Filter, which roles to fetch.
     */
    where?: rolesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of roles to fetch.
     */
    orderBy?: rolesOrderByWithRelationInput | rolesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for roles.
     */
    cursor?: rolesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` roles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` roles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of roles.
     */
    distinct?: RolesScalarFieldEnum | RolesScalarFieldEnum[]
  }

  /**
   * roles findMany
   */
  export type rolesFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the roles
     */
    select?: rolesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the roles
     */
    omit?: rolesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: rolesInclude<ExtArgs> | null
    /**
     * Filter, which roles to fetch.
     */
    where?: rolesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of roles to fetch.
     */
    orderBy?: rolesOrderByWithRelationInput | rolesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing roles.
     */
    cursor?: rolesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` roles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` roles.
     */
    skip?: number
    distinct?: RolesScalarFieldEnum | RolesScalarFieldEnum[]
  }

  /**
   * roles create
   */
  export type rolesCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the roles
     */
    select?: rolesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the roles
     */
    omit?: rolesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: rolesInclude<ExtArgs> | null
    /**
     * The data needed to create a roles.
     */
    data?: XOR<rolesCreateInput, rolesUncheckedCreateInput>
  }

  /**
   * roles createMany
   */
  export type rolesCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many roles.
     */
    data: rolesCreateManyInput | rolesCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * roles update
   */
  export type rolesUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the roles
     */
    select?: rolesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the roles
     */
    omit?: rolesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: rolesInclude<ExtArgs> | null
    /**
     * The data needed to update a roles.
     */
    data: XOR<rolesUpdateInput, rolesUncheckedUpdateInput>
    /**
     * Choose, which roles to update.
     */
    where: rolesWhereUniqueInput
  }

  /**
   * roles updateMany
   */
  export type rolesUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update roles.
     */
    data: XOR<rolesUpdateManyMutationInput, rolesUncheckedUpdateManyInput>
    /**
     * Filter which roles to update
     */
    where?: rolesWhereInput
    /**
     * Limit how many roles to update.
     */
    limit?: number
  }

  /**
   * roles upsert
   */
  export type rolesUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the roles
     */
    select?: rolesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the roles
     */
    omit?: rolesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: rolesInclude<ExtArgs> | null
    /**
     * The filter to search for the roles to update in case it exists.
     */
    where: rolesWhereUniqueInput
    /**
     * In case the roles found by the `where` argument doesn't exist, create a new roles with this data.
     */
    create: XOR<rolesCreateInput, rolesUncheckedCreateInput>
    /**
     * In case the roles was found with the provided `where` argument, update it with this data.
     */
    update: XOR<rolesUpdateInput, rolesUncheckedUpdateInput>
  }

  /**
   * roles delete
   */
  export type rolesDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the roles
     */
    select?: rolesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the roles
     */
    omit?: rolesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: rolesInclude<ExtArgs> | null
    /**
     * Filter which roles to delete.
     */
    where: rolesWhereUniqueInput
  }

  /**
   * roles deleteMany
   */
  export type rolesDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which roles to delete
     */
    where?: rolesWhereInput
    /**
     * Limit how many roles to delete.
     */
    limit?: number
  }

  /**
   * roles.rolepermission
   */
  export type roles$rolepermissionArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the rolepermission
     */
    select?: rolepermissionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the rolepermission
     */
    omit?: rolepermissionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: rolepermissionInclude<ExtArgs> | null
    where?: rolepermissionWhereInput
    orderBy?: rolepermissionOrderByWithRelationInput | rolepermissionOrderByWithRelationInput[]
    cursor?: rolepermissionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RolepermissionScalarFieldEnum | RolepermissionScalarFieldEnum[]
  }

  /**
   * roles.users
   */
  export type roles$usersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the users
     */
    select?: usersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the users
     */
    omit?: usersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: usersInclude<ExtArgs> | null
    where?: usersWhereInput
    orderBy?: usersOrderByWithRelationInput | usersOrderByWithRelationInput[]
    cursor?: usersWhereUniqueInput
    take?: number
    skip?: number
    distinct?: UsersScalarFieldEnum | UsersScalarFieldEnum[]
  }

  /**
   * roles without action
   */
  export type rolesDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the roles
     */
    select?: rolesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the roles
     */
    omit?: rolesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: rolesInclude<ExtArgs> | null
  }


  /**
   * Model table_template
   */

  export type AggregateTable_template = {
    _count: Table_templateCountAggregateOutputType | null
    _avg: Table_templateAvgAggregateOutputType | null
    _sum: Table_templateSumAggregateOutputType | null
    _min: Table_templateMinAggregateOutputType | null
    _max: Table_templateMaxAggregateOutputType | null
  }

  export type Table_templateAvgAggregateOutputType = {
    id: number | null
    deletedBy: number | null
  }

  export type Table_templateSumAggregateOutputType = {
    id: number | null
    deletedBy: number | null
  }

  export type Table_templateMinAggregateOutputType = {
    id: number | null
    deletedBy: number | null
    isDeleted: boolean | null
    deletedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type Table_templateMaxAggregateOutputType = {
    id: number | null
    deletedBy: number | null
    isDeleted: boolean | null
    deletedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type Table_templateCountAggregateOutputType = {
    id: number
    deletedBy: number
    isDeleted: number
    deletedAt: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type Table_templateAvgAggregateInputType = {
    id?: true
    deletedBy?: true
  }

  export type Table_templateSumAggregateInputType = {
    id?: true
    deletedBy?: true
  }

  export type Table_templateMinAggregateInputType = {
    id?: true
    deletedBy?: true
    isDeleted?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type Table_templateMaxAggregateInputType = {
    id?: true
    deletedBy?: true
    isDeleted?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type Table_templateCountAggregateInputType = {
    id?: true
    deletedBy?: true
    isDeleted?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type Table_templateAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which table_template to aggregate.
     */
    where?: table_templateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of table_templates to fetch.
     */
    orderBy?: table_templateOrderByWithRelationInput | table_templateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: table_templateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` table_templates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` table_templates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned table_templates
    **/
    _count?: true | Table_templateCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: Table_templateAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: Table_templateSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: Table_templateMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: Table_templateMaxAggregateInputType
  }

  export type GetTable_templateAggregateType<T extends Table_templateAggregateArgs> = {
        [P in keyof T & keyof AggregateTable_template]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTable_template[P]>
      : GetScalarType<T[P], AggregateTable_template[P]>
  }




  export type table_templateGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: table_templateWhereInput
    orderBy?: table_templateOrderByWithAggregationInput | table_templateOrderByWithAggregationInput[]
    by: Table_templateScalarFieldEnum[] | Table_templateScalarFieldEnum
    having?: table_templateScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: Table_templateCountAggregateInputType | true
    _avg?: Table_templateAvgAggregateInputType
    _sum?: Table_templateSumAggregateInputType
    _min?: Table_templateMinAggregateInputType
    _max?: Table_templateMaxAggregateInputType
  }

  export type Table_templateGroupByOutputType = {
    id: number
    deletedBy: number
    isDeleted: boolean
    deletedAt: Date | null
    createdAt: Date
    updatedAt: Date
    _count: Table_templateCountAggregateOutputType | null
    _avg: Table_templateAvgAggregateOutputType | null
    _sum: Table_templateSumAggregateOutputType | null
    _min: Table_templateMinAggregateOutputType | null
    _max: Table_templateMaxAggregateOutputType | null
  }

  type GetTable_templateGroupByPayload<T extends table_templateGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<Table_templateGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof Table_templateGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], Table_templateGroupByOutputType[P]>
            : GetScalarType<T[P], Table_templateGroupByOutputType[P]>
        }
      >
    >


  export type table_templateSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    deletedBy?: boolean
    isDeleted?: boolean
    deletedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["table_template"]>



  export type table_templateSelectScalar = {
    id?: boolean
    deletedBy?: boolean
    isDeleted?: boolean
    deletedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type table_templateOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "deletedBy" | "isDeleted" | "deletedAt" | "createdAt" | "updatedAt", ExtArgs["result"]["table_template"]>

  export type $table_templatePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "table_template"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      deletedBy: number
      isDeleted: boolean
      deletedAt: Date | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["table_template"]>
    composites: {}
  }

  type table_templateGetPayload<S extends boolean | null | undefined | table_templateDefaultArgs> = $Result.GetResult<Prisma.$table_templatePayload, S>

  type table_templateCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<table_templateFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: Table_templateCountAggregateInputType | true
    }

  export interface table_templateDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['table_template'], meta: { name: 'table_template' } }
    /**
     * Find zero or one Table_template that matches the filter.
     * @param {table_templateFindUniqueArgs} args - Arguments to find a Table_template
     * @example
     * // Get one Table_template
     * const table_template = await prisma.table_template.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends table_templateFindUniqueArgs>(args: SelectSubset<T, table_templateFindUniqueArgs<ExtArgs>>): Prisma__table_templateClient<$Result.GetResult<Prisma.$table_templatePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Table_template that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {table_templateFindUniqueOrThrowArgs} args - Arguments to find a Table_template
     * @example
     * // Get one Table_template
     * const table_template = await prisma.table_template.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends table_templateFindUniqueOrThrowArgs>(args: SelectSubset<T, table_templateFindUniqueOrThrowArgs<ExtArgs>>): Prisma__table_templateClient<$Result.GetResult<Prisma.$table_templatePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Table_template that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {table_templateFindFirstArgs} args - Arguments to find a Table_template
     * @example
     * // Get one Table_template
     * const table_template = await prisma.table_template.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends table_templateFindFirstArgs>(args?: SelectSubset<T, table_templateFindFirstArgs<ExtArgs>>): Prisma__table_templateClient<$Result.GetResult<Prisma.$table_templatePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Table_template that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {table_templateFindFirstOrThrowArgs} args - Arguments to find a Table_template
     * @example
     * // Get one Table_template
     * const table_template = await prisma.table_template.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends table_templateFindFirstOrThrowArgs>(args?: SelectSubset<T, table_templateFindFirstOrThrowArgs<ExtArgs>>): Prisma__table_templateClient<$Result.GetResult<Prisma.$table_templatePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Table_templates that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {table_templateFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Table_templates
     * const table_templates = await prisma.table_template.findMany()
     * 
     * // Get first 10 Table_templates
     * const table_templates = await prisma.table_template.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const table_templateWithIdOnly = await prisma.table_template.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends table_templateFindManyArgs>(args?: SelectSubset<T, table_templateFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$table_templatePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Table_template.
     * @param {table_templateCreateArgs} args - Arguments to create a Table_template.
     * @example
     * // Create one Table_template
     * const Table_template = await prisma.table_template.create({
     *   data: {
     *     // ... data to create a Table_template
     *   }
     * })
     * 
     */
    create<T extends table_templateCreateArgs>(args: SelectSubset<T, table_templateCreateArgs<ExtArgs>>): Prisma__table_templateClient<$Result.GetResult<Prisma.$table_templatePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Table_templates.
     * @param {table_templateCreateManyArgs} args - Arguments to create many Table_templates.
     * @example
     * // Create many Table_templates
     * const table_template = await prisma.table_template.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends table_templateCreateManyArgs>(args?: SelectSubset<T, table_templateCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Table_template.
     * @param {table_templateDeleteArgs} args - Arguments to delete one Table_template.
     * @example
     * // Delete one Table_template
     * const Table_template = await prisma.table_template.delete({
     *   where: {
     *     // ... filter to delete one Table_template
     *   }
     * })
     * 
     */
    delete<T extends table_templateDeleteArgs>(args: SelectSubset<T, table_templateDeleteArgs<ExtArgs>>): Prisma__table_templateClient<$Result.GetResult<Prisma.$table_templatePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Table_template.
     * @param {table_templateUpdateArgs} args - Arguments to update one Table_template.
     * @example
     * // Update one Table_template
     * const table_template = await prisma.table_template.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends table_templateUpdateArgs>(args: SelectSubset<T, table_templateUpdateArgs<ExtArgs>>): Prisma__table_templateClient<$Result.GetResult<Prisma.$table_templatePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Table_templates.
     * @param {table_templateDeleteManyArgs} args - Arguments to filter Table_templates to delete.
     * @example
     * // Delete a few Table_templates
     * const { count } = await prisma.table_template.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends table_templateDeleteManyArgs>(args?: SelectSubset<T, table_templateDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Table_templates.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {table_templateUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Table_templates
     * const table_template = await prisma.table_template.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends table_templateUpdateManyArgs>(args: SelectSubset<T, table_templateUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Table_template.
     * @param {table_templateUpsertArgs} args - Arguments to update or create a Table_template.
     * @example
     * // Update or create a Table_template
     * const table_template = await prisma.table_template.upsert({
     *   create: {
     *     // ... data to create a Table_template
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Table_template we want to update
     *   }
     * })
     */
    upsert<T extends table_templateUpsertArgs>(args: SelectSubset<T, table_templateUpsertArgs<ExtArgs>>): Prisma__table_templateClient<$Result.GetResult<Prisma.$table_templatePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Table_templates.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {table_templateCountArgs} args - Arguments to filter Table_templates to count.
     * @example
     * // Count the number of Table_templates
     * const count = await prisma.table_template.count({
     *   where: {
     *     // ... the filter for the Table_templates we want to count
     *   }
     * })
    **/
    count<T extends table_templateCountArgs>(
      args?: Subset<T, table_templateCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], Table_templateCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Table_template.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Table_templateAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends Table_templateAggregateArgs>(args: Subset<T, Table_templateAggregateArgs>): Prisma.PrismaPromise<GetTable_templateAggregateType<T>>

    /**
     * Group by Table_template.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {table_templateGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends table_templateGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: table_templateGroupByArgs['orderBy'] }
        : { orderBy?: table_templateGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, table_templateGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTable_templateGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the table_template model
   */
  readonly fields: table_templateFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for table_template.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__table_templateClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the table_template model
   */
  interface table_templateFieldRefs {
    readonly id: FieldRef<"table_template", 'Int'>
    readonly deletedBy: FieldRef<"table_template", 'Int'>
    readonly isDeleted: FieldRef<"table_template", 'Boolean'>
    readonly deletedAt: FieldRef<"table_template", 'DateTime'>
    readonly createdAt: FieldRef<"table_template", 'DateTime'>
    readonly updatedAt: FieldRef<"table_template", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * table_template findUnique
   */
  export type table_templateFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the table_template
     */
    select?: table_templateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the table_template
     */
    omit?: table_templateOmit<ExtArgs> | null
    /**
     * Filter, which table_template to fetch.
     */
    where: table_templateWhereUniqueInput
  }

  /**
   * table_template findUniqueOrThrow
   */
  export type table_templateFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the table_template
     */
    select?: table_templateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the table_template
     */
    omit?: table_templateOmit<ExtArgs> | null
    /**
     * Filter, which table_template to fetch.
     */
    where: table_templateWhereUniqueInput
  }

  /**
   * table_template findFirst
   */
  export type table_templateFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the table_template
     */
    select?: table_templateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the table_template
     */
    omit?: table_templateOmit<ExtArgs> | null
    /**
     * Filter, which table_template to fetch.
     */
    where?: table_templateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of table_templates to fetch.
     */
    orderBy?: table_templateOrderByWithRelationInput | table_templateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for table_templates.
     */
    cursor?: table_templateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` table_templates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` table_templates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of table_templates.
     */
    distinct?: Table_templateScalarFieldEnum | Table_templateScalarFieldEnum[]
  }

  /**
   * table_template findFirstOrThrow
   */
  export type table_templateFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the table_template
     */
    select?: table_templateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the table_template
     */
    omit?: table_templateOmit<ExtArgs> | null
    /**
     * Filter, which table_template to fetch.
     */
    where?: table_templateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of table_templates to fetch.
     */
    orderBy?: table_templateOrderByWithRelationInput | table_templateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for table_templates.
     */
    cursor?: table_templateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` table_templates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` table_templates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of table_templates.
     */
    distinct?: Table_templateScalarFieldEnum | Table_templateScalarFieldEnum[]
  }

  /**
   * table_template findMany
   */
  export type table_templateFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the table_template
     */
    select?: table_templateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the table_template
     */
    omit?: table_templateOmit<ExtArgs> | null
    /**
     * Filter, which table_templates to fetch.
     */
    where?: table_templateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of table_templates to fetch.
     */
    orderBy?: table_templateOrderByWithRelationInput | table_templateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing table_templates.
     */
    cursor?: table_templateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` table_templates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` table_templates.
     */
    skip?: number
    distinct?: Table_templateScalarFieldEnum | Table_templateScalarFieldEnum[]
  }

  /**
   * table_template create
   */
  export type table_templateCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the table_template
     */
    select?: table_templateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the table_template
     */
    omit?: table_templateOmit<ExtArgs> | null
    /**
     * The data needed to create a table_template.
     */
    data?: XOR<table_templateCreateInput, table_templateUncheckedCreateInput>
  }

  /**
   * table_template createMany
   */
  export type table_templateCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many table_templates.
     */
    data: table_templateCreateManyInput | table_templateCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * table_template update
   */
  export type table_templateUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the table_template
     */
    select?: table_templateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the table_template
     */
    omit?: table_templateOmit<ExtArgs> | null
    /**
     * The data needed to update a table_template.
     */
    data: XOR<table_templateUpdateInput, table_templateUncheckedUpdateInput>
    /**
     * Choose, which table_template to update.
     */
    where: table_templateWhereUniqueInput
  }

  /**
   * table_template updateMany
   */
  export type table_templateUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update table_templates.
     */
    data: XOR<table_templateUpdateManyMutationInput, table_templateUncheckedUpdateManyInput>
    /**
     * Filter which table_templates to update
     */
    where?: table_templateWhereInput
    /**
     * Limit how many table_templates to update.
     */
    limit?: number
  }

  /**
   * table_template upsert
   */
  export type table_templateUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the table_template
     */
    select?: table_templateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the table_template
     */
    omit?: table_templateOmit<ExtArgs> | null
    /**
     * The filter to search for the table_template to update in case it exists.
     */
    where: table_templateWhereUniqueInput
    /**
     * In case the table_template found by the `where` argument doesn't exist, create a new table_template with this data.
     */
    create: XOR<table_templateCreateInput, table_templateUncheckedCreateInput>
    /**
     * In case the table_template was found with the provided `where` argument, update it with this data.
     */
    update: XOR<table_templateUpdateInput, table_templateUncheckedUpdateInput>
  }

  /**
   * table_template delete
   */
  export type table_templateDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the table_template
     */
    select?: table_templateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the table_template
     */
    omit?: table_templateOmit<ExtArgs> | null
    /**
     * Filter which table_template to delete.
     */
    where: table_templateWhereUniqueInput
  }

  /**
   * table_template deleteMany
   */
  export type table_templateDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which table_templates to delete
     */
    where?: table_templateWhereInput
    /**
     * Limit how many table_templates to delete.
     */
    limit?: number
  }

  /**
   * table_template without action
   */
  export type table_templateDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the table_template
     */
    select?: table_templateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the table_template
     */
    omit?: table_templateOmit<ExtArgs> | null
  }


  /**
   * Model tblroles
   */

  export type AggregateTblroles = {
    _count: TblrolesCountAggregateOutputType | null
    _avg: TblrolesAvgAggregateOutputType | null
    _sum: TblrolesSumAggregateOutputType | null
    _min: TblrolesMinAggregateOutputType | null
    _max: TblrolesMaxAggregateOutputType | null
  }

  export type TblrolesAvgAggregateOutputType = {
    id: number | null
    deletedBy: number | null
  }

  export type TblrolesSumAggregateOutputType = {
    id: number | null
    deletedBy: number | null
  }

  export type TblrolesMinAggregateOutputType = {
    id: number | null
    name: string | null
    description: string | null
    isActvie: boolean | null
    deletedBy: number | null
    isDeleted: boolean | null
    deletedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type TblrolesMaxAggregateOutputType = {
    id: number | null
    name: string | null
    description: string | null
    isActvie: boolean | null
    deletedBy: number | null
    isDeleted: boolean | null
    deletedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type TblrolesCountAggregateOutputType = {
    id: number
    name: number
    description: number
    isActvie: number
    deletedBy: number
    isDeleted: number
    deletedAt: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type TblrolesAvgAggregateInputType = {
    id?: true
    deletedBy?: true
  }

  export type TblrolesSumAggregateInputType = {
    id?: true
    deletedBy?: true
  }

  export type TblrolesMinAggregateInputType = {
    id?: true
    name?: true
    description?: true
    isActvie?: true
    deletedBy?: true
    isDeleted?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type TblrolesMaxAggregateInputType = {
    id?: true
    name?: true
    description?: true
    isActvie?: true
    deletedBy?: true
    isDeleted?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type TblrolesCountAggregateInputType = {
    id?: true
    name?: true
    description?: true
    isActvie?: true
    deletedBy?: true
    isDeleted?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type TblrolesAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which tblroles to aggregate.
     */
    where?: tblrolesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of tblroles to fetch.
     */
    orderBy?: tblrolesOrderByWithRelationInput | tblrolesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: tblrolesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` tblroles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` tblroles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned tblroles
    **/
    _count?: true | TblrolesCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: TblrolesAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: TblrolesSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TblrolesMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TblrolesMaxAggregateInputType
  }

  export type GetTblrolesAggregateType<T extends TblrolesAggregateArgs> = {
        [P in keyof T & keyof AggregateTblroles]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTblroles[P]>
      : GetScalarType<T[P], AggregateTblroles[P]>
  }




  export type tblrolesGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: tblrolesWhereInput
    orderBy?: tblrolesOrderByWithAggregationInput | tblrolesOrderByWithAggregationInput[]
    by: TblrolesScalarFieldEnum[] | TblrolesScalarFieldEnum
    having?: tblrolesScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TblrolesCountAggregateInputType | true
    _avg?: TblrolesAvgAggregateInputType
    _sum?: TblrolesSumAggregateInputType
    _min?: TblrolesMinAggregateInputType
    _max?: TblrolesMaxAggregateInputType
  }

  export type TblrolesGroupByOutputType = {
    id: number
    name: string
    description: string
    isActvie: boolean | null
    deletedBy: number
    isDeleted: boolean
    deletedAt: Date | null
    createdAt: Date
    updatedAt: Date
    _count: TblrolesCountAggregateOutputType | null
    _avg: TblrolesAvgAggregateOutputType | null
    _sum: TblrolesSumAggregateOutputType | null
    _min: TblrolesMinAggregateOutputType | null
    _max: TblrolesMaxAggregateOutputType | null
  }

  type GetTblrolesGroupByPayload<T extends tblrolesGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TblrolesGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TblrolesGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TblrolesGroupByOutputType[P]>
            : GetScalarType<T[P], TblrolesGroupByOutputType[P]>
        }
      >
    >


  export type tblrolesSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    description?: boolean
    isActvie?: boolean
    deletedBy?: boolean
    isDeleted?: boolean
    deletedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["tblroles"]>



  export type tblrolesSelectScalar = {
    id?: boolean
    name?: boolean
    description?: boolean
    isActvie?: boolean
    deletedBy?: boolean
    isDeleted?: boolean
    deletedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type tblrolesOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "description" | "isActvie" | "deletedBy" | "isDeleted" | "deletedAt" | "createdAt" | "updatedAt", ExtArgs["result"]["tblroles"]>

  export type $tblrolesPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "tblroles"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string
      description: string
      isActvie: boolean | null
      deletedBy: number
      isDeleted: boolean
      deletedAt: Date | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["tblroles"]>
    composites: {}
  }

  type tblrolesGetPayload<S extends boolean | null | undefined | tblrolesDefaultArgs> = $Result.GetResult<Prisma.$tblrolesPayload, S>

  type tblrolesCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<tblrolesFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: TblrolesCountAggregateInputType | true
    }

  export interface tblrolesDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['tblroles'], meta: { name: 'tblroles' } }
    /**
     * Find zero or one Tblroles that matches the filter.
     * @param {tblrolesFindUniqueArgs} args - Arguments to find a Tblroles
     * @example
     * // Get one Tblroles
     * const tblroles = await prisma.tblroles.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends tblrolesFindUniqueArgs>(args: SelectSubset<T, tblrolesFindUniqueArgs<ExtArgs>>): Prisma__tblrolesClient<$Result.GetResult<Prisma.$tblrolesPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Tblroles that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {tblrolesFindUniqueOrThrowArgs} args - Arguments to find a Tblroles
     * @example
     * // Get one Tblroles
     * const tblroles = await prisma.tblroles.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends tblrolesFindUniqueOrThrowArgs>(args: SelectSubset<T, tblrolesFindUniqueOrThrowArgs<ExtArgs>>): Prisma__tblrolesClient<$Result.GetResult<Prisma.$tblrolesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Tblroles that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {tblrolesFindFirstArgs} args - Arguments to find a Tblroles
     * @example
     * // Get one Tblroles
     * const tblroles = await prisma.tblroles.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends tblrolesFindFirstArgs>(args?: SelectSubset<T, tblrolesFindFirstArgs<ExtArgs>>): Prisma__tblrolesClient<$Result.GetResult<Prisma.$tblrolesPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Tblroles that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {tblrolesFindFirstOrThrowArgs} args - Arguments to find a Tblroles
     * @example
     * // Get one Tblroles
     * const tblroles = await prisma.tblroles.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends tblrolesFindFirstOrThrowArgs>(args?: SelectSubset<T, tblrolesFindFirstOrThrowArgs<ExtArgs>>): Prisma__tblrolesClient<$Result.GetResult<Prisma.$tblrolesPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Tblroles that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {tblrolesFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Tblroles
     * const tblroles = await prisma.tblroles.findMany()
     * 
     * // Get first 10 Tblroles
     * const tblroles = await prisma.tblroles.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const tblrolesWithIdOnly = await prisma.tblroles.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends tblrolesFindManyArgs>(args?: SelectSubset<T, tblrolesFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$tblrolesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Tblroles.
     * @param {tblrolesCreateArgs} args - Arguments to create a Tblroles.
     * @example
     * // Create one Tblroles
     * const Tblroles = await prisma.tblroles.create({
     *   data: {
     *     // ... data to create a Tblroles
     *   }
     * })
     * 
     */
    create<T extends tblrolesCreateArgs>(args: SelectSubset<T, tblrolesCreateArgs<ExtArgs>>): Prisma__tblrolesClient<$Result.GetResult<Prisma.$tblrolesPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Tblroles.
     * @param {tblrolesCreateManyArgs} args - Arguments to create many Tblroles.
     * @example
     * // Create many Tblroles
     * const tblroles = await prisma.tblroles.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends tblrolesCreateManyArgs>(args?: SelectSubset<T, tblrolesCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Tblroles.
     * @param {tblrolesDeleteArgs} args - Arguments to delete one Tblroles.
     * @example
     * // Delete one Tblroles
     * const Tblroles = await prisma.tblroles.delete({
     *   where: {
     *     // ... filter to delete one Tblroles
     *   }
     * })
     * 
     */
    delete<T extends tblrolesDeleteArgs>(args: SelectSubset<T, tblrolesDeleteArgs<ExtArgs>>): Prisma__tblrolesClient<$Result.GetResult<Prisma.$tblrolesPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Tblroles.
     * @param {tblrolesUpdateArgs} args - Arguments to update one Tblroles.
     * @example
     * // Update one Tblroles
     * const tblroles = await prisma.tblroles.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends tblrolesUpdateArgs>(args: SelectSubset<T, tblrolesUpdateArgs<ExtArgs>>): Prisma__tblrolesClient<$Result.GetResult<Prisma.$tblrolesPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Tblroles.
     * @param {tblrolesDeleteManyArgs} args - Arguments to filter Tblroles to delete.
     * @example
     * // Delete a few Tblroles
     * const { count } = await prisma.tblroles.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends tblrolesDeleteManyArgs>(args?: SelectSubset<T, tblrolesDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Tblroles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {tblrolesUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Tblroles
     * const tblroles = await prisma.tblroles.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends tblrolesUpdateManyArgs>(args: SelectSubset<T, tblrolesUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Tblroles.
     * @param {tblrolesUpsertArgs} args - Arguments to update or create a Tblroles.
     * @example
     * // Update or create a Tblroles
     * const tblroles = await prisma.tblroles.upsert({
     *   create: {
     *     // ... data to create a Tblroles
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Tblroles we want to update
     *   }
     * })
     */
    upsert<T extends tblrolesUpsertArgs>(args: SelectSubset<T, tblrolesUpsertArgs<ExtArgs>>): Prisma__tblrolesClient<$Result.GetResult<Prisma.$tblrolesPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Tblroles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {tblrolesCountArgs} args - Arguments to filter Tblroles to count.
     * @example
     * // Count the number of Tblroles
     * const count = await prisma.tblroles.count({
     *   where: {
     *     // ... the filter for the Tblroles we want to count
     *   }
     * })
    **/
    count<T extends tblrolesCountArgs>(
      args?: Subset<T, tblrolesCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TblrolesCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Tblroles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TblrolesAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends TblrolesAggregateArgs>(args: Subset<T, TblrolesAggregateArgs>): Prisma.PrismaPromise<GetTblrolesAggregateType<T>>

    /**
     * Group by Tblroles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {tblrolesGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends tblrolesGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: tblrolesGroupByArgs['orderBy'] }
        : { orderBy?: tblrolesGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, tblrolesGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTblrolesGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the tblroles model
   */
  readonly fields: tblrolesFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for tblroles.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__tblrolesClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the tblroles model
   */
  interface tblrolesFieldRefs {
    readonly id: FieldRef<"tblroles", 'Int'>
    readonly name: FieldRef<"tblroles", 'String'>
    readonly description: FieldRef<"tblroles", 'String'>
    readonly isActvie: FieldRef<"tblroles", 'Boolean'>
    readonly deletedBy: FieldRef<"tblroles", 'Int'>
    readonly isDeleted: FieldRef<"tblroles", 'Boolean'>
    readonly deletedAt: FieldRef<"tblroles", 'DateTime'>
    readonly createdAt: FieldRef<"tblroles", 'DateTime'>
    readonly updatedAt: FieldRef<"tblroles", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * tblroles findUnique
   */
  export type tblrolesFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tblroles
     */
    select?: tblrolesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the tblroles
     */
    omit?: tblrolesOmit<ExtArgs> | null
    /**
     * Filter, which tblroles to fetch.
     */
    where: tblrolesWhereUniqueInput
  }

  /**
   * tblroles findUniqueOrThrow
   */
  export type tblrolesFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tblroles
     */
    select?: tblrolesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the tblroles
     */
    omit?: tblrolesOmit<ExtArgs> | null
    /**
     * Filter, which tblroles to fetch.
     */
    where: tblrolesWhereUniqueInput
  }

  /**
   * tblroles findFirst
   */
  export type tblrolesFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tblroles
     */
    select?: tblrolesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the tblroles
     */
    omit?: tblrolesOmit<ExtArgs> | null
    /**
     * Filter, which tblroles to fetch.
     */
    where?: tblrolesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of tblroles to fetch.
     */
    orderBy?: tblrolesOrderByWithRelationInput | tblrolesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for tblroles.
     */
    cursor?: tblrolesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` tblroles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` tblroles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of tblroles.
     */
    distinct?: TblrolesScalarFieldEnum | TblrolesScalarFieldEnum[]
  }

  /**
   * tblroles findFirstOrThrow
   */
  export type tblrolesFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tblroles
     */
    select?: tblrolesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the tblroles
     */
    omit?: tblrolesOmit<ExtArgs> | null
    /**
     * Filter, which tblroles to fetch.
     */
    where?: tblrolesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of tblroles to fetch.
     */
    orderBy?: tblrolesOrderByWithRelationInput | tblrolesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for tblroles.
     */
    cursor?: tblrolesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` tblroles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` tblroles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of tblroles.
     */
    distinct?: TblrolesScalarFieldEnum | TblrolesScalarFieldEnum[]
  }

  /**
   * tblroles findMany
   */
  export type tblrolesFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tblroles
     */
    select?: tblrolesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the tblroles
     */
    omit?: tblrolesOmit<ExtArgs> | null
    /**
     * Filter, which tblroles to fetch.
     */
    where?: tblrolesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of tblroles to fetch.
     */
    orderBy?: tblrolesOrderByWithRelationInput | tblrolesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing tblroles.
     */
    cursor?: tblrolesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` tblroles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` tblroles.
     */
    skip?: number
    distinct?: TblrolesScalarFieldEnum | TblrolesScalarFieldEnum[]
  }

  /**
   * tblroles create
   */
  export type tblrolesCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tblroles
     */
    select?: tblrolesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the tblroles
     */
    omit?: tblrolesOmit<ExtArgs> | null
    /**
     * The data needed to create a tblroles.
     */
    data: XOR<tblrolesCreateInput, tblrolesUncheckedCreateInput>
  }

  /**
   * tblroles createMany
   */
  export type tblrolesCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many tblroles.
     */
    data: tblrolesCreateManyInput | tblrolesCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * tblroles update
   */
  export type tblrolesUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tblroles
     */
    select?: tblrolesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the tblroles
     */
    omit?: tblrolesOmit<ExtArgs> | null
    /**
     * The data needed to update a tblroles.
     */
    data: XOR<tblrolesUpdateInput, tblrolesUncheckedUpdateInput>
    /**
     * Choose, which tblroles to update.
     */
    where: tblrolesWhereUniqueInput
  }

  /**
   * tblroles updateMany
   */
  export type tblrolesUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update tblroles.
     */
    data: XOR<tblrolesUpdateManyMutationInput, tblrolesUncheckedUpdateManyInput>
    /**
     * Filter which tblroles to update
     */
    where?: tblrolesWhereInput
    /**
     * Limit how many tblroles to update.
     */
    limit?: number
  }

  /**
   * tblroles upsert
   */
  export type tblrolesUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tblroles
     */
    select?: tblrolesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the tblroles
     */
    omit?: tblrolesOmit<ExtArgs> | null
    /**
     * The filter to search for the tblroles to update in case it exists.
     */
    where: tblrolesWhereUniqueInput
    /**
     * In case the tblroles found by the `where` argument doesn't exist, create a new tblroles with this data.
     */
    create: XOR<tblrolesCreateInput, tblrolesUncheckedCreateInput>
    /**
     * In case the tblroles was found with the provided `where` argument, update it with this data.
     */
    update: XOR<tblrolesUpdateInput, tblrolesUncheckedUpdateInput>
  }

  /**
   * tblroles delete
   */
  export type tblrolesDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tblroles
     */
    select?: tblrolesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the tblroles
     */
    omit?: tblrolesOmit<ExtArgs> | null
    /**
     * Filter which tblroles to delete.
     */
    where: tblrolesWhereUniqueInput
  }

  /**
   * tblroles deleteMany
   */
  export type tblrolesDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which tblroles to delete
     */
    where?: tblrolesWhereInput
    /**
     * Limit how many tblroles to delete.
     */
    limit?: number
  }

  /**
   * tblroles without action
   */
  export type tblrolesDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tblroles
     */
    select?: tblrolesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the tblroles
     */
    omit?: tblrolesOmit<ExtArgs> | null
  }


  /**
   * Model users
   */

  export type AggregateUsers = {
    _count: UsersCountAggregateOutputType | null
    _avg: UsersAvgAggregateOutputType | null
    _sum: UsersSumAggregateOutputType | null
    _min: UsersMinAggregateOutputType | null
    _max: UsersMaxAggregateOutputType | null
  }

  export type UsersAvgAggregateOutputType = {
    id: number | null
    roleId: number | null
    deletedBy: number | null
  }

  export type UsersSumAggregateOutputType = {
    id: number | null
    roleId: number | null
    deletedBy: number | null
  }

  export type UsersMinAggregateOutputType = {
    id: number | null
    email: string | null
    fullName: string | null
    avatar: string | null
    password: string | null
    facebookId: string | null
    googleId: string | null
    roleId: number | null
    deletedBy: number | null
    isDeleted: boolean | null
    deletedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UsersMaxAggregateOutputType = {
    id: number | null
    email: string | null
    fullName: string | null
    avatar: string | null
    password: string | null
    facebookId: string | null
    googleId: string | null
    roleId: number | null
    deletedBy: number | null
    isDeleted: boolean | null
    deletedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UsersCountAggregateOutputType = {
    id: number
    email: number
    fullName: number
    avatar: number
    password: number
    facebookId: number
    googleId: number
    roleId: number
    deletedBy: number
    isDeleted: number
    deletedAt: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type UsersAvgAggregateInputType = {
    id?: true
    roleId?: true
    deletedBy?: true
  }

  export type UsersSumAggregateInputType = {
    id?: true
    roleId?: true
    deletedBy?: true
  }

  export type UsersMinAggregateInputType = {
    id?: true
    email?: true
    fullName?: true
    avatar?: true
    password?: true
    facebookId?: true
    googleId?: true
    roleId?: true
    deletedBy?: true
    isDeleted?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UsersMaxAggregateInputType = {
    id?: true
    email?: true
    fullName?: true
    avatar?: true
    password?: true
    facebookId?: true
    googleId?: true
    roleId?: true
    deletedBy?: true
    isDeleted?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UsersCountAggregateInputType = {
    id?: true
    email?: true
    fullName?: true
    avatar?: true
    password?: true
    facebookId?: true
    googleId?: true
    roleId?: true
    deletedBy?: true
    isDeleted?: true
    deletedAt?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type UsersAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which users to aggregate.
     */
    where?: usersWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of users to fetch.
     */
    orderBy?: usersOrderByWithRelationInput | usersOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: usersWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned users
    **/
    _count?: true | UsersCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: UsersAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: UsersSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UsersMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UsersMaxAggregateInputType
  }

  export type GetUsersAggregateType<T extends UsersAggregateArgs> = {
        [P in keyof T & keyof AggregateUsers]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUsers[P]>
      : GetScalarType<T[P], AggregateUsers[P]>
  }




  export type usersGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: usersWhereInput
    orderBy?: usersOrderByWithAggregationInput | usersOrderByWithAggregationInput[]
    by: UsersScalarFieldEnum[] | UsersScalarFieldEnum
    having?: usersScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UsersCountAggregateInputType | true
    _avg?: UsersAvgAggregateInputType
    _sum?: UsersSumAggregateInputType
    _min?: UsersMinAggregateInputType
    _max?: UsersMaxAggregateInputType
  }

  export type UsersGroupByOutputType = {
    id: number
    email: string
    fullName: string | null
    avatar: string | null
    password: string | null
    facebookId: string | null
    googleId: string | null
    roleId: number
    deletedBy: number
    isDeleted: boolean
    deletedAt: Date | null
    createdAt: Date
    updatedAt: Date
    _count: UsersCountAggregateOutputType | null
    _avg: UsersAvgAggregateOutputType | null
    _sum: UsersSumAggregateOutputType | null
    _min: UsersMinAggregateOutputType | null
    _max: UsersMaxAggregateOutputType | null
  }

  type GetUsersGroupByPayload<T extends usersGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UsersGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UsersGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UsersGroupByOutputType[P]>
            : GetScalarType<T[P], UsersGroupByOutputType[P]>
        }
      >
    >


  export type usersSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    fullName?: boolean
    avatar?: boolean
    password?: boolean
    facebookId?: boolean
    googleId?: boolean
    roleId?: boolean
    deletedBy?: boolean
    isDeleted?: boolean
    deletedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    chatgroupmembers?: boolean | users$chatgroupmembersArgs<ExtArgs>
    chatgroups?: boolean | users$chatgroupsArgs<ExtArgs>
    chatmessages?: boolean | users$chatmessagesArgs<ExtArgs>
    chats?: boolean | users$chatsArgs<ExtArgs>
    roles?: boolean | rolesDefaultArgs<ExtArgs>
    _count?: boolean | UsersCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["users"]>



  export type usersSelectScalar = {
    id?: boolean
    email?: boolean
    fullName?: boolean
    avatar?: boolean
    password?: boolean
    facebookId?: boolean
    googleId?: boolean
    roleId?: boolean
    deletedBy?: boolean
    isDeleted?: boolean
    deletedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type usersOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "email" | "fullName" | "avatar" | "password" | "facebookId" | "googleId" | "roleId" | "deletedBy" | "isDeleted" | "deletedAt" | "createdAt" | "updatedAt", ExtArgs["result"]["users"]>
  export type usersInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    chatgroupmembers?: boolean | users$chatgroupmembersArgs<ExtArgs>
    chatgroups?: boolean | users$chatgroupsArgs<ExtArgs>
    chatmessages?: boolean | users$chatmessagesArgs<ExtArgs>
    chats?: boolean | users$chatsArgs<ExtArgs>
    roles?: boolean | rolesDefaultArgs<ExtArgs>
    _count?: boolean | UsersCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $usersPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "users"
    objects: {
      chatgroupmembers: Prisma.$chatgroupmembersPayload<ExtArgs>[]
      chatgroups: Prisma.$chatgroupsPayload<ExtArgs>[]
      chatmessages: Prisma.$chatmessagesPayload<ExtArgs>[]
      chats: Prisma.$chatsPayload<ExtArgs>[]
      roles: Prisma.$rolesPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      email: string
      fullName: string | null
      avatar: string | null
      password: string | null
      facebookId: string | null
      googleId: string | null
      roleId: number
      deletedBy: number
      isDeleted: boolean
      deletedAt: Date | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["users"]>
    composites: {}
  }

  type usersGetPayload<S extends boolean | null | undefined | usersDefaultArgs> = $Result.GetResult<Prisma.$usersPayload, S>

  type usersCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<usersFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UsersCountAggregateInputType | true
    }

  export interface usersDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['users'], meta: { name: 'users' } }
    /**
     * Find zero or one Users that matches the filter.
     * @param {usersFindUniqueArgs} args - Arguments to find a Users
     * @example
     * // Get one Users
     * const users = await prisma.users.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends usersFindUniqueArgs>(args: SelectSubset<T, usersFindUniqueArgs<ExtArgs>>): Prisma__usersClient<$Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Users that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {usersFindUniqueOrThrowArgs} args - Arguments to find a Users
     * @example
     * // Get one Users
     * const users = await prisma.users.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends usersFindUniqueOrThrowArgs>(args: SelectSubset<T, usersFindUniqueOrThrowArgs<ExtArgs>>): Prisma__usersClient<$Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {usersFindFirstArgs} args - Arguments to find a Users
     * @example
     * // Get one Users
     * const users = await prisma.users.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends usersFindFirstArgs>(args?: SelectSubset<T, usersFindFirstArgs<ExtArgs>>): Prisma__usersClient<$Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Users that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {usersFindFirstOrThrowArgs} args - Arguments to find a Users
     * @example
     * // Get one Users
     * const users = await prisma.users.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends usersFindFirstOrThrowArgs>(args?: SelectSubset<T, usersFindFirstOrThrowArgs<ExtArgs>>): Prisma__usersClient<$Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {usersFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.users.findMany()
     * 
     * // Get first 10 Users
     * const users = await prisma.users.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const usersWithIdOnly = await prisma.users.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends usersFindManyArgs>(args?: SelectSubset<T, usersFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Users.
     * @param {usersCreateArgs} args - Arguments to create a Users.
     * @example
     * // Create one Users
     * const Users = await prisma.users.create({
     *   data: {
     *     // ... data to create a Users
     *   }
     * })
     * 
     */
    create<T extends usersCreateArgs>(args: SelectSubset<T, usersCreateArgs<ExtArgs>>): Prisma__usersClient<$Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Users.
     * @param {usersCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const users = await prisma.users.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends usersCreateManyArgs>(args?: SelectSubset<T, usersCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Users.
     * @param {usersDeleteArgs} args - Arguments to delete one Users.
     * @example
     * // Delete one Users
     * const Users = await prisma.users.delete({
     *   where: {
     *     // ... filter to delete one Users
     *   }
     * })
     * 
     */
    delete<T extends usersDeleteArgs>(args: SelectSubset<T, usersDeleteArgs<ExtArgs>>): Prisma__usersClient<$Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Users.
     * @param {usersUpdateArgs} args - Arguments to update one Users.
     * @example
     * // Update one Users
     * const users = await prisma.users.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends usersUpdateArgs>(args: SelectSubset<T, usersUpdateArgs<ExtArgs>>): Prisma__usersClient<$Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Users.
     * @param {usersDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.users.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends usersDeleteManyArgs>(args?: SelectSubset<T, usersDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {usersUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const users = await prisma.users.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends usersUpdateManyArgs>(args: SelectSubset<T, usersUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Users.
     * @param {usersUpsertArgs} args - Arguments to update or create a Users.
     * @example
     * // Update or create a Users
     * const users = await prisma.users.upsert({
     *   create: {
     *     // ... data to create a Users
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Users we want to update
     *   }
     * })
     */
    upsert<T extends usersUpsertArgs>(args: SelectSubset<T, usersUpsertArgs<ExtArgs>>): Prisma__usersClient<$Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {usersCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.users.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends usersCountArgs>(
      args?: Subset<T, usersCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UsersCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsersAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UsersAggregateArgs>(args: Subset<T, UsersAggregateArgs>): Prisma.PrismaPromise<GetUsersAggregateType<T>>

    /**
     * Group by Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {usersGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends usersGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: usersGroupByArgs['orderBy'] }
        : { orderBy?: usersGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, usersGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUsersGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the users model
   */
  readonly fields: usersFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for users.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__usersClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    chatgroupmembers<T extends users$chatgroupmembersArgs<ExtArgs> = {}>(args?: Subset<T, users$chatgroupmembersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$chatgroupmembersPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    chatgroups<T extends users$chatgroupsArgs<ExtArgs> = {}>(args?: Subset<T, users$chatgroupsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$chatgroupsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    chatmessages<T extends users$chatmessagesArgs<ExtArgs> = {}>(args?: Subset<T, users$chatmessagesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$chatmessagesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    chats<T extends users$chatsArgs<ExtArgs> = {}>(args?: Subset<T, users$chatsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$chatsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    roles<T extends rolesDefaultArgs<ExtArgs> = {}>(args?: Subset<T, rolesDefaultArgs<ExtArgs>>): Prisma__rolesClient<$Result.GetResult<Prisma.$rolesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the users model
   */
  interface usersFieldRefs {
    readonly id: FieldRef<"users", 'Int'>
    readonly email: FieldRef<"users", 'String'>
    readonly fullName: FieldRef<"users", 'String'>
    readonly avatar: FieldRef<"users", 'String'>
    readonly password: FieldRef<"users", 'String'>
    readonly facebookId: FieldRef<"users", 'String'>
    readonly googleId: FieldRef<"users", 'String'>
    readonly roleId: FieldRef<"users", 'Int'>
    readonly deletedBy: FieldRef<"users", 'Int'>
    readonly isDeleted: FieldRef<"users", 'Boolean'>
    readonly deletedAt: FieldRef<"users", 'DateTime'>
    readonly createdAt: FieldRef<"users", 'DateTime'>
    readonly updatedAt: FieldRef<"users", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * users findUnique
   */
  export type usersFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the users
     */
    select?: usersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the users
     */
    omit?: usersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: usersInclude<ExtArgs> | null
    /**
     * Filter, which users to fetch.
     */
    where: usersWhereUniqueInput
  }

  /**
   * users findUniqueOrThrow
   */
  export type usersFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the users
     */
    select?: usersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the users
     */
    omit?: usersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: usersInclude<ExtArgs> | null
    /**
     * Filter, which users to fetch.
     */
    where: usersWhereUniqueInput
  }

  /**
   * users findFirst
   */
  export type usersFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the users
     */
    select?: usersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the users
     */
    omit?: usersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: usersInclude<ExtArgs> | null
    /**
     * Filter, which users to fetch.
     */
    where?: usersWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of users to fetch.
     */
    orderBy?: usersOrderByWithRelationInput | usersOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for users.
     */
    cursor?: usersWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of users.
     */
    distinct?: UsersScalarFieldEnum | UsersScalarFieldEnum[]
  }

  /**
   * users findFirstOrThrow
   */
  export type usersFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the users
     */
    select?: usersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the users
     */
    omit?: usersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: usersInclude<ExtArgs> | null
    /**
     * Filter, which users to fetch.
     */
    where?: usersWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of users to fetch.
     */
    orderBy?: usersOrderByWithRelationInput | usersOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for users.
     */
    cursor?: usersWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of users.
     */
    distinct?: UsersScalarFieldEnum | UsersScalarFieldEnum[]
  }

  /**
   * users findMany
   */
  export type usersFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the users
     */
    select?: usersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the users
     */
    omit?: usersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: usersInclude<ExtArgs> | null
    /**
     * Filter, which users to fetch.
     */
    where?: usersWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of users to fetch.
     */
    orderBy?: usersOrderByWithRelationInput | usersOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing users.
     */
    cursor?: usersWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` users.
     */
    skip?: number
    distinct?: UsersScalarFieldEnum | UsersScalarFieldEnum[]
  }

  /**
   * users create
   */
  export type usersCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the users
     */
    select?: usersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the users
     */
    omit?: usersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: usersInclude<ExtArgs> | null
    /**
     * The data needed to create a users.
     */
    data: XOR<usersCreateInput, usersUncheckedCreateInput>
  }

  /**
   * users createMany
   */
  export type usersCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many users.
     */
    data: usersCreateManyInput | usersCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * users update
   */
  export type usersUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the users
     */
    select?: usersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the users
     */
    omit?: usersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: usersInclude<ExtArgs> | null
    /**
     * The data needed to update a users.
     */
    data: XOR<usersUpdateInput, usersUncheckedUpdateInput>
    /**
     * Choose, which users to update.
     */
    where: usersWhereUniqueInput
  }

  /**
   * users updateMany
   */
  export type usersUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update users.
     */
    data: XOR<usersUpdateManyMutationInput, usersUncheckedUpdateManyInput>
    /**
     * Filter which users to update
     */
    where?: usersWhereInput
    /**
     * Limit how many users to update.
     */
    limit?: number
  }

  /**
   * users upsert
   */
  export type usersUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the users
     */
    select?: usersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the users
     */
    omit?: usersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: usersInclude<ExtArgs> | null
    /**
     * The filter to search for the users to update in case it exists.
     */
    where: usersWhereUniqueInput
    /**
     * In case the users found by the `where` argument doesn't exist, create a new users with this data.
     */
    create: XOR<usersCreateInput, usersUncheckedCreateInput>
    /**
     * In case the users was found with the provided `where` argument, update it with this data.
     */
    update: XOR<usersUpdateInput, usersUncheckedUpdateInput>
  }

  /**
   * users delete
   */
  export type usersDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the users
     */
    select?: usersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the users
     */
    omit?: usersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: usersInclude<ExtArgs> | null
    /**
     * Filter which users to delete.
     */
    where: usersWhereUniqueInput
  }

  /**
   * users deleteMany
   */
  export type usersDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which users to delete
     */
    where?: usersWhereInput
    /**
     * Limit how many users to delete.
     */
    limit?: number
  }

  /**
   * users.chatgroupmembers
   */
  export type users$chatgroupmembersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the chatgroupmembers
     */
    select?: chatgroupmembersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the chatgroupmembers
     */
    omit?: chatgroupmembersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: chatgroupmembersInclude<ExtArgs> | null
    where?: chatgroupmembersWhereInput
    orderBy?: chatgroupmembersOrderByWithRelationInput | chatgroupmembersOrderByWithRelationInput[]
    cursor?: chatgroupmembersWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ChatgroupmembersScalarFieldEnum | ChatgroupmembersScalarFieldEnum[]
  }

  /**
   * users.chatgroups
   */
  export type users$chatgroupsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the chatgroups
     */
    select?: chatgroupsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the chatgroups
     */
    omit?: chatgroupsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: chatgroupsInclude<ExtArgs> | null
    where?: chatgroupsWhereInput
    orderBy?: chatgroupsOrderByWithRelationInput | chatgroupsOrderByWithRelationInput[]
    cursor?: chatgroupsWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ChatgroupsScalarFieldEnum | ChatgroupsScalarFieldEnum[]
  }

  /**
   * users.chatmessages
   */
  export type users$chatmessagesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the chatmessages
     */
    select?: chatmessagesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the chatmessages
     */
    omit?: chatmessagesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: chatmessagesInclude<ExtArgs> | null
    where?: chatmessagesWhereInput
    orderBy?: chatmessagesOrderByWithRelationInput | chatmessagesOrderByWithRelationInput[]
    cursor?: chatmessagesWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ChatmessagesScalarFieldEnum | ChatmessagesScalarFieldEnum[]
  }

  /**
   * users.chats
   */
  export type users$chatsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the chats
     */
    select?: chatsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the chats
     */
    omit?: chatsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: chatsInclude<ExtArgs> | null
    where?: chatsWhereInput
    orderBy?: chatsOrderByWithRelationInput | chatsOrderByWithRelationInput[]
    cursor?: chatsWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ChatsScalarFieldEnum | ChatsScalarFieldEnum[]
  }

  /**
   * users without action
   */
  export type usersDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the users
     */
    select?: usersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the users
     */
    omit?: usersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: usersInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const ArticlesScalarFieldEnum: {
    id: 'id',
    title: 'title',
    content: 'content',
    imageUrl: 'imageUrl',
    views: 'views',
    userId: 'userId',
    deletedBy: 'deletedBy',
    isDeleted: 'isDeleted',
    deletedAt: 'deletedAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type ArticlesScalarFieldEnum = (typeof ArticlesScalarFieldEnum)[keyof typeof ArticlesScalarFieldEnum]


  export const ChatgroupmembersScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    chatGroupId: 'chatGroupId',
    deletedBy: 'deletedBy',
    isDeleted: 'isDeleted',
    deletedAt: 'deletedAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type ChatgroupmembersScalarFieldEnum = (typeof ChatgroupmembersScalarFieldEnum)[keyof typeof ChatgroupmembersScalarFieldEnum]


  export const ChatgroupsScalarFieldEnum: {
    id: 'id',
    keyForChatOne: 'keyForChatOne',
    name: 'name',
    ownerId: 'ownerId',
    deletedBy: 'deletedBy',
    isDeleted: 'isDeleted',
    deletedAt: 'deletedAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type ChatgroupsScalarFieldEnum = (typeof ChatgroupsScalarFieldEnum)[keyof typeof ChatgroupsScalarFieldEnum]


  export const ChatmessagesScalarFieldEnum: {
    id: 'id',
    chatGroupId: 'chatGroupId',
    userIdSender: 'userIdSender',
    messageText: 'messageText',
    deletedBy: 'deletedBy',
    isDeleted: 'isDeleted',
    deletedAt: 'deletedAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type ChatmessagesScalarFieldEnum = (typeof ChatmessagesScalarFieldEnum)[keyof typeof ChatmessagesScalarFieldEnum]


  export const ChatsScalarFieldEnum: {
    id: 'id',
    message: 'message',
    userId: 'userId',
    roomId: 'roomId',
    deletedBy: 'deletedBy',
    isDeleted: 'isDeleted',
    deletedAt: 'deletedAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type ChatsScalarFieldEnum = (typeof ChatsScalarFieldEnum)[keyof typeof ChatsScalarFieldEnum]


  export const PermissionsScalarFieldEnum: {
    id: 'id',
    name: 'name',
    endpoint: 'endpoint',
    method: 'method',
    module: 'module',
    deletedBy: 'deletedBy',
    isDeleted: 'isDeleted',
    deletedAt: 'deletedAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type PermissionsScalarFieldEnum = (typeof PermissionsScalarFieldEnum)[keyof typeof PermissionsScalarFieldEnum]


  export const RolepermissionScalarFieldEnum: {
    id: 'id',
    roleId: 'roleId',
    permissionId: 'permissionId',
    isActive: 'isActive',
    deletedBy: 'deletedBy',
    isDeleted: 'isDeleted',
    deletedAt: 'deletedAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type RolepermissionScalarFieldEnum = (typeof RolepermissionScalarFieldEnum)[keyof typeof RolepermissionScalarFieldEnum]


  export const RolesScalarFieldEnum: {
    id: 'id',
    name: 'name',
    description: 'description',
    isActive: 'isActive',
    deletedBy: 'deletedBy',
    isDeleted: 'isDeleted',
    deletedAt: 'deletedAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type RolesScalarFieldEnum = (typeof RolesScalarFieldEnum)[keyof typeof RolesScalarFieldEnum]


  export const Table_templateScalarFieldEnum: {
    id: 'id',
    deletedBy: 'deletedBy',
    isDeleted: 'isDeleted',
    deletedAt: 'deletedAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type Table_templateScalarFieldEnum = (typeof Table_templateScalarFieldEnum)[keyof typeof Table_templateScalarFieldEnum]


  export const TblrolesScalarFieldEnum: {
    id: 'id',
    name: 'name',
    description: 'description',
    isActvie: 'isActvie',
    deletedBy: 'deletedBy',
    isDeleted: 'isDeleted',
    deletedAt: 'deletedAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type TblrolesScalarFieldEnum = (typeof TblrolesScalarFieldEnum)[keyof typeof TblrolesScalarFieldEnum]


  export const UsersScalarFieldEnum: {
    id: 'id',
    email: 'email',
    fullName: 'fullName',
    avatar: 'avatar',
    password: 'password',
    facebookId: 'facebookId',
    googleId: 'googleId',
    roleId: 'roleId',
    deletedBy: 'deletedBy',
    isDeleted: 'isDeleted',
    deletedAt: 'deletedAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type UsersScalarFieldEnum = (typeof UsersScalarFieldEnum)[keyof typeof UsersScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  export const articlesOrderByRelevanceFieldEnum: {
    title: 'title',
    content: 'content',
    imageUrl: 'imageUrl'
  };

  export type articlesOrderByRelevanceFieldEnum = (typeof articlesOrderByRelevanceFieldEnum)[keyof typeof articlesOrderByRelevanceFieldEnum]


  export const chatgroupsOrderByRelevanceFieldEnum: {
    keyForChatOne: 'keyForChatOne',
    name: 'name'
  };

  export type chatgroupsOrderByRelevanceFieldEnum = (typeof chatgroupsOrderByRelevanceFieldEnum)[keyof typeof chatgroupsOrderByRelevanceFieldEnum]


  export const chatmessagesOrderByRelevanceFieldEnum: {
    messageText: 'messageText'
  };

  export type chatmessagesOrderByRelevanceFieldEnum = (typeof chatmessagesOrderByRelevanceFieldEnum)[keyof typeof chatmessagesOrderByRelevanceFieldEnum]


  export const chatsOrderByRelevanceFieldEnum: {
    message: 'message',
    roomId: 'roomId'
  };

  export type chatsOrderByRelevanceFieldEnum = (typeof chatsOrderByRelevanceFieldEnum)[keyof typeof chatsOrderByRelevanceFieldEnum]


  export const permissionsOrderByRelevanceFieldEnum: {
    name: 'name',
    endpoint: 'endpoint',
    method: 'method',
    module: 'module'
  };

  export type permissionsOrderByRelevanceFieldEnum = (typeof permissionsOrderByRelevanceFieldEnum)[keyof typeof permissionsOrderByRelevanceFieldEnum]


  export const rolesOrderByRelevanceFieldEnum: {
    name: 'name',
    description: 'description'
  };

  export type rolesOrderByRelevanceFieldEnum = (typeof rolesOrderByRelevanceFieldEnum)[keyof typeof rolesOrderByRelevanceFieldEnum]


  export const tblrolesOrderByRelevanceFieldEnum: {
    name: 'name',
    description: 'description'
  };

  export type tblrolesOrderByRelevanceFieldEnum = (typeof tblrolesOrderByRelevanceFieldEnum)[keyof typeof tblrolesOrderByRelevanceFieldEnum]


  export const usersOrderByRelevanceFieldEnum: {
    email: 'email',
    fullName: 'fullName',
    avatar: 'avatar',
    password: 'password',
    facebookId: 'facebookId',
    googleId: 'googleId'
  };

  export type usersOrderByRelevanceFieldEnum = (typeof usersOrderByRelevanceFieldEnum)[keyof typeof usersOrderByRelevanceFieldEnum]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    
  /**
   * Deep Input Types
   */


  export type articlesWhereInput = {
    AND?: articlesWhereInput | articlesWhereInput[]
    OR?: articlesWhereInput[]
    NOT?: articlesWhereInput | articlesWhereInput[]
    id?: IntFilter<"articles"> | number
    title?: StringNullableFilter<"articles"> | string | null
    content?: StringNullableFilter<"articles"> | string | null
    imageUrl?: StringNullableFilter<"articles"> | string | null
    views?: IntFilter<"articles"> | number
    userId?: IntFilter<"articles"> | number
    deletedBy?: IntFilter<"articles"> | number
    isDeleted?: BoolFilter<"articles"> | boolean
    deletedAt?: DateTimeNullableFilter<"articles"> | Date | string | null
    createdAt?: DateTimeFilter<"articles"> | Date | string
    updatedAt?: DateTimeFilter<"articles"> | Date | string
  }

  export type articlesOrderByWithRelationInput = {
    id?: SortOrder
    title?: SortOrderInput | SortOrder
    content?: SortOrderInput | SortOrder
    imageUrl?: SortOrderInput | SortOrder
    views?: SortOrder
    userId?: SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _relevance?: articlesOrderByRelevanceInput
  }

  export type articlesWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: articlesWhereInput | articlesWhereInput[]
    OR?: articlesWhereInput[]
    NOT?: articlesWhereInput | articlesWhereInput[]
    title?: StringNullableFilter<"articles"> | string | null
    content?: StringNullableFilter<"articles"> | string | null
    imageUrl?: StringNullableFilter<"articles"> | string | null
    views?: IntFilter<"articles"> | number
    userId?: IntFilter<"articles"> | number
    deletedBy?: IntFilter<"articles"> | number
    isDeleted?: BoolFilter<"articles"> | boolean
    deletedAt?: DateTimeNullableFilter<"articles"> | Date | string | null
    createdAt?: DateTimeFilter<"articles"> | Date | string
    updatedAt?: DateTimeFilter<"articles"> | Date | string
  }, "id">

  export type articlesOrderByWithAggregationInput = {
    id?: SortOrder
    title?: SortOrderInput | SortOrder
    content?: SortOrderInput | SortOrder
    imageUrl?: SortOrderInput | SortOrder
    views?: SortOrder
    userId?: SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: articlesCountOrderByAggregateInput
    _avg?: articlesAvgOrderByAggregateInput
    _max?: articlesMaxOrderByAggregateInput
    _min?: articlesMinOrderByAggregateInput
    _sum?: articlesSumOrderByAggregateInput
  }

  export type articlesScalarWhereWithAggregatesInput = {
    AND?: articlesScalarWhereWithAggregatesInput | articlesScalarWhereWithAggregatesInput[]
    OR?: articlesScalarWhereWithAggregatesInput[]
    NOT?: articlesScalarWhereWithAggregatesInput | articlesScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"articles"> | number
    title?: StringNullableWithAggregatesFilter<"articles"> | string | null
    content?: StringNullableWithAggregatesFilter<"articles"> | string | null
    imageUrl?: StringNullableWithAggregatesFilter<"articles"> | string | null
    views?: IntWithAggregatesFilter<"articles"> | number
    userId?: IntWithAggregatesFilter<"articles"> | number
    deletedBy?: IntWithAggregatesFilter<"articles"> | number
    isDeleted?: BoolWithAggregatesFilter<"articles"> | boolean
    deletedAt?: DateTimeNullableWithAggregatesFilter<"articles"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"articles"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"articles"> | Date | string
  }

  export type chatgroupmembersWhereInput = {
    AND?: chatgroupmembersWhereInput | chatgroupmembersWhereInput[]
    OR?: chatgroupmembersWhereInput[]
    NOT?: chatgroupmembersWhereInput | chatgroupmembersWhereInput[]
    id?: IntFilter<"chatgroupmembers"> | number
    userId?: IntNullableFilter<"chatgroupmembers"> | number | null
    chatGroupId?: IntNullableFilter<"chatgroupmembers"> | number | null
    deletedBy?: IntFilter<"chatgroupmembers"> | number
    isDeleted?: BoolFilter<"chatgroupmembers"> | boolean
    deletedAt?: DateTimeNullableFilter<"chatgroupmembers"> | Date | string | null
    createdAt?: DateTimeFilter<"chatgroupmembers"> | Date | string
    updatedAt?: DateTimeFilter<"chatgroupmembers"> | Date | string
    users?: XOR<UsersNullableScalarRelationFilter, usersWhereInput> | null
    chatgroups?: XOR<ChatgroupsNullableScalarRelationFilter, chatgroupsWhereInput> | null
  }

  export type chatgroupmembersOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrderInput | SortOrder
    chatGroupId?: SortOrderInput | SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    users?: usersOrderByWithRelationInput
    chatgroups?: chatgroupsOrderByWithRelationInput
  }

  export type chatgroupmembersWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: chatgroupmembersWhereInput | chatgroupmembersWhereInput[]
    OR?: chatgroupmembersWhereInput[]
    NOT?: chatgroupmembersWhereInput | chatgroupmembersWhereInput[]
    userId?: IntNullableFilter<"chatgroupmembers"> | number | null
    chatGroupId?: IntNullableFilter<"chatgroupmembers"> | number | null
    deletedBy?: IntFilter<"chatgroupmembers"> | number
    isDeleted?: BoolFilter<"chatgroupmembers"> | boolean
    deletedAt?: DateTimeNullableFilter<"chatgroupmembers"> | Date | string | null
    createdAt?: DateTimeFilter<"chatgroupmembers"> | Date | string
    updatedAt?: DateTimeFilter<"chatgroupmembers"> | Date | string
    users?: XOR<UsersNullableScalarRelationFilter, usersWhereInput> | null
    chatgroups?: XOR<ChatgroupsNullableScalarRelationFilter, chatgroupsWhereInput> | null
  }, "id">

  export type chatgroupmembersOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrderInput | SortOrder
    chatGroupId?: SortOrderInput | SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: chatgroupmembersCountOrderByAggregateInput
    _avg?: chatgroupmembersAvgOrderByAggregateInput
    _max?: chatgroupmembersMaxOrderByAggregateInput
    _min?: chatgroupmembersMinOrderByAggregateInput
    _sum?: chatgroupmembersSumOrderByAggregateInput
  }

  export type chatgroupmembersScalarWhereWithAggregatesInput = {
    AND?: chatgroupmembersScalarWhereWithAggregatesInput | chatgroupmembersScalarWhereWithAggregatesInput[]
    OR?: chatgroupmembersScalarWhereWithAggregatesInput[]
    NOT?: chatgroupmembersScalarWhereWithAggregatesInput | chatgroupmembersScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"chatgroupmembers"> | number
    userId?: IntNullableWithAggregatesFilter<"chatgroupmembers"> | number | null
    chatGroupId?: IntNullableWithAggregatesFilter<"chatgroupmembers"> | number | null
    deletedBy?: IntWithAggregatesFilter<"chatgroupmembers"> | number
    isDeleted?: BoolWithAggregatesFilter<"chatgroupmembers"> | boolean
    deletedAt?: DateTimeNullableWithAggregatesFilter<"chatgroupmembers"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"chatgroupmembers"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"chatgroupmembers"> | Date | string
  }

  export type chatgroupsWhereInput = {
    AND?: chatgroupsWhereInput | chatgroupsWhereInput[]
    OR?: chatgroupsWhereInput[]
    NOT?: chatgroupsWhereInput | chatgroupsWhereInput[]
    id?: IntFilter<"chatgroups"> | number
    keyForChatOne?: StringNullableFilter<"chatgroups"> | string | null
    name?: StringNullableFilter<"chatgroups"> | string | null
    ownerId?: IntNullableFilter<"chatgroups"> | number | null
    deletedBy?: IntFilter<"chatgroups"> | number
    isDeleted?: BoolFilter<"chatgroups"> | boolean
    deletedAt?: DateTimeNullableFilter<"chatgroups"> | Date | string | null
    createdAt?: DateTimeFilter<"chatgroups"> | Date | string
    updatedAt?: DateTimeFilter<"chatgroups"> | Date | string
    chatgroupmembers?: ChatgroupmembersListRelationFilter
    users?: XOR<UsersNullableScalarRelationFilter, usersWhereInput> | null
    chatmessages?: ChatmessagesListRelationFilter
  }

  export type chatgroupsOrderByWithRelationInput = {
    id?: SortOrder
    keyForChatOne?: SortOrderInput | SortOrder
    name?: SortOrderInput | SortOrder
    ownerId?: SortOrderInput | SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    chatgroupmembers?: chatgroupmembersOrderByRelationAggregateInput
    users?: usersOrderByWithRelationInput
    chatmessages?: chatmessagesOrderByRelationAggregateInput
    _relevance?: chatgroupsOrderByRelevanceInput
  }

  export type chatgroupsWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    keyForChatOne?: string
    AND?: chatgroupsWhereInput | chatgroupsWhereInput[]
    OR?: chatgroupsWhereInput[]
    NOT?: chatgroupsWhereInput | chatgroupsWhereInput[]
    name?: StringNullableFilter<"chatgroups"> | string | null
    ownerId?: IntNullableFilter<"chatgroups"> | number | null
    deletedBy?: IntFilter<"chatgroups"> | number
    isDeleted?: BoolFilter<"chatgroups"> | boolean
    deletedAt?: DateTimeNullableFilter<"chatgroups"> | Date | string | null
    createdAt?: DateTimeFilter<"chatgroups"> | Date | string
    updatedAt?: DateTimeFilter<"chatgroups"> | Date | string
    chatgroupmembers?: ChatgroupmembersListRelationFilter
    users?: XOR<UsersNullableScalarRelationFilter, usersWhereInput> | null
    chatmessages?: ChatmessagesListRelationFilter
  }, "id" | "keyForChatOne">

  export type chatgroupsOrderByWithAggregationInput = {
    id?: SortOrder
    keyForChatOne?: SortOrderInput | SortOrder
    name?: SortOrderInput | SortOrder
    ownerId?: SortOrderInput | SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: chatgroupsCountOrderByAggregateInput
    _avg?: chatgroupsAvgOrderByAggregateInput
    _max?: chatgroupsMaxOrderByAggregateInput
    _min?: chatgroupsMinOrderByAggregateInput
    _sum?: chatgroupsSumOrderByAggregateInput
  }

  export type chatgroupsScalarWhereWithAggregatesInput = {
    AND?: chatgroupsScalarWhereWithAggregatesInput | chatgroupsScalarWhereWithAggregatesInput[]
    OR?: chatgroupsScalarWhereWithAggregatesInput[]
    NOT?: chatgroupsScalarWhereWithAggregatesInput | chatgroupsScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"chatgroups"> | number
    keyForChatOne?: StringNullableWithAggregatesFilter<"chatgroups"> | string | null
    name?: StringNullableWithAggregatesFilter<"chatgroups"> | string | null
    ownerId?: IntNullableWithAggregatesFilter<"chatgroups"> | number | null
    deletedBy?: IntWithAggregatesFilter<"chatgroups"> | number
    isDeleted?: BoolWithAggregatesFilter<"chatgroups"> | boolean
    deletedAt?: DateTimeNullableWithAggregatesFilter<"chatgroups"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"chatgroups"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"chatgroups"> | Date | string
  }

  export type chatmessagesWhereInput = {
    AND?: chatmessagesWhereInput | chatmessagesWhereInput[]
    OR?: chatmessagesWhereInput[]
    NOT?: chatmessagesWhereInput | chatmessagesWhereInput[]
    id?: IntFilter<"chatmessages"> | number
    chatGroupId?: IntFilter<"chatmessages"> | number
    userIdSender?: IntFilter<"chatmessages"> | number
    messageText?: StringNullableFilter<"chatmessages"> | string | null
    deletedBy?: IntFilter<"chatmessages"> | number
    isDeleted?: BoolFilter<"chatmessages"> | boolean
    deletedAt?: DateTimeNullableFilter<"chatmessages"> | Date | string | null
    createdAt?: DateTimeFilter<"chatmessages"> | Date | string
    updatedAt?: DateTimeFilter<"chatmessages"> | Date | string
    chatgroups?: XOR<ChatgroupsScalarRelationFilter, chatgroupsWhereInput>
    users?: XOR<UsersScalarRelationFilter, usersWhereInput>
  }

  export type chatmessagesOrderByWithRelationInput = {
    id?: SortOrder
    chatGroupId?: SortOrder
    userIdSender?: SortOrder
    messageText?: SortOrderInput | SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    chatgroups?: chatgroupsOrderByWithRelationInput
    users?: usersOrderByWithRelationInput
    _relevance?: chatmessagesOrderByRelevanceInput
  }

  export type chatmessagesWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: chatmessagesWhereInput | chatmessagesWhereInput[]
    OR?: chatmessagesWhereInput[]
    NOT?: chatmessagesWhereInput | chatmessagesWhereInput[]
    chatGroupId?: IntFilter<"chatmessages"> | number
    userIdSender?: IntFilter<"chatmessages"> | number
    messageText?: StringNullableFilter<"chatmessages"> | string | null
    deletedBy?: IntFilter<"chatmessages"> | number
    isDeleted?: BoolFilter<"chatmessages"> | boolean
    deletedAt?: DateTimeNullableFilter<"chatmessages"> | Date | string | null
    createdAt?: DateTimeFilter<"chatmessages"> | Date | string
    updatedAt?: DateTimeFilter<"chatmessages"> | Date | string
    chatgroups?: XOR<ChatgroupsScalarRelationFilter, chatgroupsWhereInput>
    users?: XOR<UsersScalarRelationFilter, usersWhereInput>
  }, "id">

  export type chatmessagesOrderByWithAggregationInput = {
    id?: SortOrder
    chatGroupId?: SortOrder
    userIdSender?: SortOrder
    messageText?: SortOrderInput | SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: chatmessagesCountOrderByAggregateInput
    _avg?: chatmessagesAvgOrderByAggregateInput
    _max?: chatmessagesMaxOrderByAggregateInput
    _min?: chatmessagesMinOrderByAggregateInput
    _sum?: chatmessagesSumOrderByAggregateInput
  }

  export type chatmessagesScalarWhereWithAggregatesInput = {
    AND?: chatmessagesScalarWhereWithAggregatesInput | chatmessagesScalarWhereWithAggregatesInput[]
    OR?: chatmessagesScalarWhereWithAggregatesInput[]
    NOT?: chatmessagesScalarWhereWithAggregatesInput | chatmessagesScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"chatmessages"> | number
    chatGroupId?: IntWithAggregatesFilter<"chatmessages"> | number
    userIdSender?: IntWithAggregatesFilter<"chatmessages"> | number
    messageText?: StringNullableWithAggregatesFilter<"chatmessages"> | string | null
    deletedBy?: IntWithAggregatesFilter<"chatmessages"> | number
    isDeleted?: BoolWithAggregatesFilter<"chatmessages"> | boolean
    deletedAt?: DateTimeNullableWithAggregatesFilter<"chatmessages"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"chatmessages"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"chatmessages"> | Date | string
  }

  export type chatsWhereInput = {
    AND?: chatsWhereInput | chatsWhereInput[]
    OR?: chatsWhereInput[]
    NOT?: chatsWhereInput | chatsWhereInput[]
    id?: IntFilter<"chats"> | number
    message?: StringNullableFilter<"chats"> | string | null
    userId?: IntFilter<"chats"> | number
    roomId?: StringFilter<"chats"> | string
    deletedBy?: IntFilter<"chats"> | number
    isDeleted?: BoolFilter<"chats"> | boolean
    deletedAt?: DateTimeNullableFilter<"chats"> | Date | string | null
    createdAt?: DateTimeFilter<"chats"> | Date | string
    updatedAt?: DateTimeFilter<"chats"> | Date | string
    users?: XOR<UsersScalarRelationFilter, usersWhereInput>
  }

  export type chatsOrderByWithRelationInput = {
    id?: SortOrder
    message?: SortOrderInput | SortOrder
    userId?: SortOrder
    roomId?: SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    users?: usersOrderByWithRelationInput
    _relevance?: chatsOrderByRelevanceInput
  }

  export type chatsWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: chatsWhereInput | chatsWhereInput[]
    OR?: chatsWhereInput[]
    NOT?: chatsWhereInput | chatsWhereInput[]
    message?: StringNullableFilter<"chats"> | string | null
    userId?: IntFilter<"chats"> | number
    roomId?: StringFilter<"chats"> | string
    deletedBy?: IntFilter<"chats"> | number
    isDeleted?: BoolFilter<"chats"> | boolean
    deletedAt?: DateTimeNullableFilter<"chats"> | Date | string | null
    createdAt?: DateTimeFilter<"chats"> | Date | string
    updatedAt?: DateTimeFilter<"chats"> | Date | string
    users?: XOR<UsersScalarRelationFilter, usersWhereInput>
  }, "id">

  export type chatsOrderByWithAggregationInput = {
    id?: SortOrder
    message?: SortOrderInput | SortOrder
    userId?: SortOrder
    roomId?: SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: chatsCountOrderByAggregateInput
    _avg?: chatsAvgOrderByAggregateInput
    _max?: chatsMaxOrderByAggregateInput
    _min?: chatsMinOrderByAggregateInput
    _sum?: chatsSumOrderByAggregateInput
  }

  export type chatsScalarWhereWithAggregatesInput = {
    AND?: chatsScalarWhereWithAggregatesInput | chatsScalarWhereWithAggregatesInput[]
    OR?: chatsScalarWhereWithAggregatesInput[]
    NOT?: chatsScalarWhereWithAggregatesInput | chatsScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"chats"> | number
    message?: StringNullableWithAggregatesFilter<"chats"> | string | null
    userId?: IntWithAggregatesFilter<"chats"> | number
    roomId?: StringWithAggregatesFilter<"chats"> | string
    deletedBy?: IntWithAggregatesFilter<"chats"> | number
    isDeleted?: BoolWithAggregatesFilter<"chats"> | boolean
    deletedAt?: DateTimeNullableWithAggregatesFilter<"chats"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"chats"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"chats"> | Date | string
  }

  export type permissionsWhereInput = {
    AND?: permissionsWhereInput | permissionsWhereInput[]
    OR?: permissionsWhereInput[]
    NOT?: permissionsWhereInput | permissionsWhereInput[]
    id?: IntFilter<"permissions"> | number
    name?: StringFilter<"permissions"> | string
    endpoint?: StringFilter<"permissions"> | string
    method?: StringFilter<"permissions"> | string
    module?: StringFilter<"permissions"> | string
    deletedBy?: IntFilter<"permissions"> | number
    isDeleted?: BoolFilter<"permissions"> | boolean
    deletedAt?: DateTimeFilter<"permissions"> | Date | string
    createdAt?: DateTimeFilter<"permissions"> | Date | string
    updatedAt?: DateTimeFilter<"permissions"> | Date | string
    rolepermission?: RolepermissionListRelationFilter
  }

  export type permissionsOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    endpoint?: SortOrder
    method?: SortOrder
    module?: SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    rolepermission?: rolepermissionOrderByRelationAggregateInput
    _relevance?: permissionsOrderByRelevanceInput
  }

  export type permissionsWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: permissionsWhereInput | permissionsWhereInput[]
    OR?: permissionsWhereInput[]
    NOT?: permissionsWhereInput | permissionsWhereInput[]
    name?: StringFilter<"permissions"> | string
    endpoint?: StringFilter<"permissions"> | string
    method?: StringFilter<"permissions"> | string
    module?: StringFilter<"permissions"> | string
    deletedBy?: IntFilter<"permissions"> | number
    isDeleted?: BoolFilter<"permissions"> | boolean
    deletedAt?: DateTimeFilter<"permissions"> | Date | string
    createdAt?: DateTimeFilter<"permissions"> | Date | string
    updatedAt?: DateTimeFilter<"permissions"> | Date | string
    rolepermission?: RolepermissionListRelationFilter
  }, "id">

  export type permissionsOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    endpoint?: SortOrder
    method?: SortOrder
    module?: SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: permissionsCountOrderByAggregateInput
    _avg?: permissionsAvgOrderByAggregateInput
    _max?: permissionsMaxOrderByAggregateInput
    _min?: permissionsMinOrderByAggregateInput
    _sum?: permissionsSumOrderByAggregateInput
  }

  export type permissionsScalarWhereWithAggregatesInput = {
    AND?: permissionsScalarWhereWithAggregatesInput | permissionsScalarWhereWithAggregatesInput[]
    OR?: permissionsScalarWhereWithAggregatesInput[]
    NOT?: permissionsScalarWhereWithAggregatesInput | permissionsScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"permissions"> | number
    name?: StringWithAggregatesFilter<"permissions"> | string
    endpoint?: StringWithAggregatesFilter<"permissions"> | string
    method?: StringWithAggregatesFilter<"permissions"> | string
    module?: StringWithAggregatesFilter<"permissions"> | string
    deletedBy?: IntWithAggregatesFilter<"permissions"> | number
    isDeleted?: BoolWithAggregatesFilter<"permissions"> | boolean
    deletedAt?: DateTimeWithAggregatesFilter<"permissions"> | Date | string
    createdAt?: DateTimeWithAggregatesFilter<"permissions"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"permissions"> | Date | string
  }

  export type rolepermissionWhereInput = {
    AND?: rolepermissionWhereInput | rolepermissionWhereInput[]
    OR?: rolepermissionWhereInput[]
    NOT?: rolepermissionWhereInput | rolepermissionWhereInput[]
    id?: IntFilter<"rolepermission"> | number
    roleId?: IntFilter<"rolepermission"> | number
    permissionId?: IntFilter<"rolepermission"> | number
    isActive?: BoolNullableFilter<"rolepermission"> | boolean | null
    deletedBy?: IntFilter<"rolepermission"> | number
    isDeleted?: BoolFilter<"rolepermission"> | boolean
    deletedAt?: DateTimeNullableFilter<"rolepermission"> | Date | string | null
    createdAt?: DateTimeFilter<"rolepermission"> | Date | string
    updatedAt?: DateTimeFilter<"rolepermission"> | Date | string
    roles?: XOR<RolesScalarRelationFilter, rolesWhereInput>
    permissions?: XOR<PermissionsScalarRelationFilter, permissionsWhereInput>
  }

  export type rolepermissionOrderByWithRelationInput = {
    id?: SortOrder
    roleId?: SortOrder
    permissionId?: SortOrder
    isActive?: SortOrderInput | SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    roles?: rolesOrderByWithRelationInput
    permissions?: permissionsOrderByWithRelationInput
  }

  export type rolepermissionWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: rolepermissionWhereInput | rolepermissionWhereInput[]
    OR?: rolepermissionWhereInput[]
    NOT?: rolepermissionWhereInput | rolepermissionWhereInput[]
    roleId?: IntFilter<"rolepermission"> | number
    permissionId?: IntFilter<"rolepermission"> | number
    isActive?: BoolNullableFilter<"rolepermission"> | boolean | null
    deletedBy?: IntFilter<"rolepermission"> | number
    isDeleted?: BoolFilter<"rolepermission"> | boolean
    deletedAt?: DateTimeNullableFilter<"rolepermission"> | Date | string | null
    createdAt?: DateTimeFilter<"rolepermission"> | Date | string
    updatedAt?: DateTimeFilter<"rolepermission"> | Date | string
    roles?: XOR<RolesScalarRelationFilter, rolesWhereInput>
    permissions?: XOR<PermissionsScalarRelationFilter, permissionsWhereInput>
  }, "id">

  export type rolepermissionOrderByWithAggregationInput = {
    id?: SortOrder
    roleId?: SortOrder
    permissionId?: SortOrder
    isActive?: SortOrderInput | SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: rolepermissionCountOrderByAggregateInput
    _avg?: rolepermissionAvgOrderByAggregateInput
    _max?: rolepermissionMaxOrderByAggregateInput
    _min?: rolepermissionMinOrderByAggregateInput
    _sum?: rolepermissionSumOrderByAggregateInput
  }

  export type rolepermissionScalarWhereWithAggregatesInput = {
    AND?: rolepermissionScalarWhereWithAggregatesInput | rolepermissionScalarWhereWithAggregatesInput[]
    OR?: rolepermissionScalarWhereWithAggregatesInput[]
    NOT?: rolepermissionScalarWhereWithAggregatesInput | rolepermissionScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"rolepermission"> | number
    roleId?: IntWithAggregatesFilter<"rolepermission"> | number
    permissionId?: IntWithAggregatesFilter<"rolepermission"> | number
    isActive?: BoolNullableWithAggregatesFilter<"rolepermission"> | boolean | null
    deletedBy?: IntWithAggregatesFilter<"rolepermission"> | number
    isDeleted?: BoolWithAggregatesFilter<"rolepermission"> | boolean
    deletedAt?: DateTimeNullableWithAggregatesFilter<"rolepermission"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"rolepermission"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"rolepermission"> | Date | string
  }

  export type rolesWhereInput = {
    AND?: rolesWhereInput | rolesWhereInput[]
    OR?: rolesWhereInput[]
    NOT?: rolesWhereInput | rolesWhereInput[]
    id?: IntFilter<"roles"> | number
    name?: StringNullableFilter<"roles"> | string | null
    description?: StringNullableFilter<"roles"> | string | null
    isActive?: BoolNullableFilter<"roles"> | boolean | null
    deletedBy?: IntFilter<"roles"> | number
    isDeleted?: BoolFilter<"roles"> | boolean
    deletedAt?: DateTimeNullableFilter<"roles"> | Date | string | null
    createdAt?: DateTimeFilter<"roles"> | Date | string
    updatedAt?: DateTimeFilter<"roles"> | Date | string
    rolepermission?: RolepermissionListRelationFilter
    users?: UsersListRelationFilter
  }

  export type rolesOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrderInput | SortOrder
    description?: SortOrderInput | SortOrder
    isActive?: SortOrderInput | SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    rolepermission?: rolepermissionOrderByRelationAggregateInput
    users?: usersOrderByRelationAggregateInput
    _relevance?: rolesOrderByRelevanceInput
  }

  export type rolesWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: rolesWhereInput | rolesWhereInput[]
    OR?: rolesWhereInput[]
    NOT?: rolesWhereInput | rolesWhereInput[]
    name?: StringNullableFilter<"roles"> | string | null
    description?: StringNullableFilter<"roles"> | string | null
    isActive?: BoolNullableFilter<"roles"> | boolean | null
    deletedBy?: IntFilter<"roles"> | number
    isDeleted?: BoolFilter<"roles"> | boolean
    deletedAt?: DateTimeNullableFilter<"roles"> | Date | string | null
    createdAt?: DateTimeFilter<"roles"> | Date | string
    updatedAt?: DateTimeFilter<"roles"> | Date | string
    rolepermission?: RolepermissionListRelationFilter
    users?: UsersListRelationFilter
  }, "id">

  export type rolesOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrderInput | SortOrder
    description?: SortOrderInput | SortOrder
    isActive?: SortOrderInput | SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: rolesCountOrderByAggregateInput
    _avg?: rolesAvgOrderByAggregateInput
    _max?: rolesMaxOrderByAggregateInput
    _min?: rolesMinOrderByAggregateInput
    _sum?: rolesSumOrderByAggregateInput
  }

  export type rolesScalarWhereWithAggregatesInput = {
    AND?: rolesScalarWhereWithAggregatesInput | rolesScalarWhereWithAggregatesInput[]
    OR?: rolesScalarWhereWithAggregatesInput[]
    NOT?: rolesScalarWhereWithAggregatesInput | rolesScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"roles"> | number
    name?: StringNullableWithAggregatesFilter<"roles"> | string | null
    description?: StringNullableWithAggregatesFilter<"roles"> | string | null
    isActive?: BoolNullableWithAggregatesFilter<"roles"> | boolean | null
    deletedBy?: IntWithAggregatesFilter<"roles"> | number
    isDeleted?: BoolWithAggregatesFilter<"roles"> | boolean
    deletedAt?: DateTimeNullableWithAggregatesFilter<"roles"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"roles"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"roles"> | Date | string
  }

  export type table_templateWhereInput = {
    AND?: table_templateWhereInput | table_templateWhereInput[]
    OR?: table_templateWhereInput[]
    NOT?: table_templateWhereInput | table_templateWhereInput[]
    id?: IntFilter<"table_template"> | number
    deletedBy?: IntFilter<"table_template"> | number
    isDeleted?: BoolFilter<"table_template"> | boolean
    deletedAt?: DateTimeNullableFilter<"table_template"> | Date | string | null
    createdAt?: DateTimeFilter<"table_template"> | Date | string
    updatedAt?: DateTimeFilter<"table_template"> | Date | string
  }

  export type table_templateOrderByWithRelationInput = {
    id?: SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type table_templateWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: table_templateWhereInput | table_templateWhereInput[]
    OR?: table_templateWhereInput[]
    NOT?: table_templateWhereInput | table_templateWhereInput[]
    deletedBy?: IntFilter<"table_template"> | number
    isDeleted?: BoolFilter<"table_template"> | boolean
    deletedAt?: DateTimeNullableFilter<"table_template"> | Date | string | null
    createdAt?: DateTimeFilter<"table_template"> | Date | string
    updatedAt?: DateTimeFilter<"table_template"> | Date | string
  }, "id">

  export type table_templateOrderByWithAggregationInput = {
    id?: SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: table_templateCountOrderByAggregateInput
    _avg?: table_templateAvgOrderByAggregateInput
    _max?: table_templateMaxOrderByAggregateInput
    _min?: table_templateMinOrderByAggregateInput
    _sum?: table_templateSumOrderByAggregateInput
  }

  export type table_templateScalarWhereWithAggregatesInput = {
    AND?: table_templateScalarWhereWithAggregatesInput | table_templateScalarWhereWithAggregatesInput[]
    OR?: table_templateScalarWhereWithAggregatesInput[]
    NOT?: table_templateScalarWhereWithAggregatesInput | table_templateScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"table_template"> | number
    deletedBy?: IntWithAggregatesFilter<"table_template"> | number
    isDeleted?: BoolWithAggregatesFilter<"table_template"> | boolean
    deletedAt?: DateTimeNullableWithAggregatesFilter<"table_template"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"table_template"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"table_template"> | Date | string
  }

  export type tblrolesWhereInput = {
    AND?: tblrolesWhereInput | tblrolesWhereInput[]
    OR?: tblrolesWhereInput[]
    NOT?: tblrolesWhereInput | tblrolesWhereInput[]
    id?: IntFilter<"tblroles"> | number
    name?: StringFilter<"tblroles"> | string
    description?: StringFilter<"tblroles"> | string
    isActvie?: BoolNullableFilter<"tblroles"> | boolean | null
    deletedBy?: IntFilter<"tblroles"> | number
    isDeleted?: BoolFilter<"tblroles"> | boolean
    deletedAt?: DateTimeNullableFilter<"tblroles"> | Date | string | null
    createdAt?: DateTimeFilter<"tblroles"> | Date | string
    updatedAt?: DateTimeFilter<"tblroles"> | Date | string
  }

  export type tblrolesOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    isActvie?: SortOrderInput | SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _relevance?: tblrolesOrderByRelevanceInput
  }

  export type tblrolesWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: tblrolesWhereInput | tblrolesWhereInput[]
    OR?: tblrolesWhereInput[]
    NOT?: tblrolesWhereInput | tblrolesWhereInput[]
    name?: StringFilter<"tblroles"> | string
    description?: StringFilter<"tblroles"> | string
    isActvie?: BoolNullableFilter<"tblroles"> | boolean | null
    deletedBy?: IntFilter<"tblroles"> | number
    isDeleted?: BoolFilter<"tblroles"> | boolean
    deletedAt?: DateTimeNullableFilter<"tblroles"> | Date | string | null
    createdAt?: DateTimeFilter<"tblroles"> | Date | string
    updatedAt?: DateTimeFilter<"tblroles"> | Date | string
  }, "id">

  export type tblrolesOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    isActvie?: SortOrderInput | SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: tblrolesCountOrderByAggregateInput
    _avg?: tblrolesAvgOrderByAggregateInput
    _max?: tblrolesMaxOrderByAggregateInput
    _min?: tblrolesMinOrderByAggregateInput
    _sum?: tblrolesSumOrderByAggregateInput
  }

  export type tblrolesScalarWhereWithAggregatesInput = {
    AND?: tblrolesScalarWhereWithAggregatesInput | tblrolesScalarWhereWithAggregatesInput[]
    OR?: tblrolesScalarWhereWithAggregatesInput[]
    NOT?: tblrolesScalarWhereWithAggregatesInput | tblrolesScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"tblroles"> | number
    name?: StringWithAggregatesFilter<"tblroles"> | string
    description?: StringWithAggregatesFilter<"tblroles"> | string
    isActvie?: BoolNullableWithAggregatesFilter<"tblroles"> | boolean | null
    deletedBy?: IntWithAggregatesFilter<"tblroles"> | number
    isDeleted?: BoolWithAggregatesFilter<"tblroles"> | boolean
    deletedAt?: DateTimeNullableWithAggregatesFilter<"tblroles"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"tblroles"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"tblroles"> | Date | string
  }

  export type usersWhereInput = {
    AND?: usersWhereInput | usersWhereInput[]
    OR?: usersWhereInput[]
    NOT?: usersWhereInput | usersWhereInput[]
    id?: IntFilter<"users"> | number
    email?: StringFilter<"users"> | string
    fullName?: StringNullableFilter<"users"> | string | null
    avatar?: StringNullableFilter<"users"> | string | null
    password?: StringNullableFilter<"users"> | string | null
    facebookId?: StringNullableFilter<"users"> | string | null
    googleId?: StringNullableFilter<"users"> | string | null
    roleId?: IntFilter<"users"> | number
    deletedBy?: IntFilter<"users"> | number
    isDeleted?: BoolFilter<"users"> | boolean
    deletedAt?: DateTimeNullableFilter<"users"> | Date | string | null
    createdAt?: DateTimeFilter<"users"> | Date | string
    updatedAt?: DateTimeFilter<"users"> | Date | string
    chatgroupmembers?: ChatgroupmembersListRelationFilter
    chatgroups?: ChatgroupsListRelationFilter
    chatmessages?: ChatmessagesListRelationFilter
    chats?: ChatsListRelationFilter
    roles?: XOR<RolesScalarRelationFilter, rolesWhereInput>
  }

  export type usersOrderByWithRelationInput = {
    id?: SortOrder
    email?: SortOrder
    fullName?: SortOrderInput | SortOrder
    avatar?: SortOrderInput | SortOrder
    password?: SortOrderInput | SortOrder
    facebookId?: SortOrderInput | SortOrder
    googleId?: SortOrderInput | SortOrder
    roleId?: SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    chatgroupmembers?: chatgroupmembersOrderByRelationAggregateInput
    chatgroups?: chatgroupsOrderByRelationAggregateInput
    chatmessages?: chatmessagesOrderByRelationAggregateInput
    chats?: chatsOrderByRelationAggregateInput
    roles?: rolesOrderByWithRelationInput
    _relevance?: usersOrderByRelevanceInput
  }

  export type usersWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    email?: string
    facebookId?: string
    googleId?: string
    AND?: usersWhereInput | usersWhereInput[]
    OR?: usersWhereInput[]
    NOT?: usersWhereInput | usersWhereInput[]
    fullName?: StringNullableFilter<"users"> | string | null
    avatar?: StringNullableFilter<"users"> | string | null
    password?: StringNullableFilter<"users"> | string | null
    roleId?: IntFilter<"users"> | number
    deletedBy?: IntFilter<"users"> | number
    isDeleted?: BoolFilter<"users"> | boolean
    deletedAt?: DateTimeNullableFilter<"users"> | Date | string | null
    createdAt?: DateTimeFilter<"users"> | Date | string
    updatedAt?: DateTimeFilter<"users"> | Date | string
    chatgroupmembers?: ChatgroupmembersListRelationFilter
    chatgroups?: ChatgroupsListRelationFilter
    chatmessages?: ChatmessagesListRelationFilter
    chats?: ChatsListRelationFilter
    roles?: XOR<RolesScalarRelationFilter, rolesWhereInput>
  }, "id" | "email" | "facebookId" | "googleId">

  export type usersOrderByWithAggregationInput = {
    id?: SortOrder
    email?: SortOrder
    fullName?: SortOrderInput | SortOrder
    avatar?: SortOrderInput | SortOrder
    password?: SortOrderInput | SortOrder
    facebookId?: SortOrderInput | SortOrder
    googleId?: SortOrderInput | SortOrder
    roleId?: SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: usersCountOrderByAggregateInput
    _avg?: usersAvgOrderByAggregateInput
    _max?: usersMaxOrderByAggregateInput
    _min?: usersMinOrderByAggregateInput
    _sum?: usersSumOrderByAggregateInput
  }

  export type usersScalarWhereWithAggregatesInput = {
    AND?: usersScalarWhereWithAggregatesInput | usersScalarWhereWithAggregatesInput[]
    OR?: usersScalarWhereWithAggregatesInput[]
    NOT?: usersScalarWhereWithAggregatesInput | usersScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"users"> | number
    email?: StringWithAggregatesFilter<"users"> | string
    fullName?: StringNullableWithAggregatesFilter<"users"> | string | null
    avatar?: StringNullableWithAggregatesFilter<"users"> | string | null
    password?: StringNullableWithAggregatesFilter<"users"> | string | null
    facebookId?: StringNullableWithAggregatesFilter<"users"> | string | null
    googleId?: StringNullableWithAggregatesFilter<"users"> | string | null
    roleId?: IntWithAggregatesFilter<"users"> | number
    deletedBy?: IntWithAggregatesFilter<"users"> | number
    isDeleted?: BoolWithAggregatesFilter<"users"> | boolean
    deletedAt?: DateTimeNullableWithAggregatesFilter<"users"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"users"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"users"> | Date | string
  }

  export type articlesCreateInput = {
    title?: string | null
    content?: string | null
    imageUrl?: string | null
    views?: number
    userId: number
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type articlesUncheckedCreateInput = {
    id?: number
    title?: string | null
    content?: string | null
    imageUrl?: string | null
    views?: number
    userId: number
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type articlesUpdateInput = {
    title?: NullableStringFieldUpdateOperationsInput | string | null
    content?: NullableStringFieldUpdateOperationsInput | string | null
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    views?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type articlesUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    title?: NullableStringFieldUpdateOperationsInput | string | null
    content?: NullableStringFieldUpdateOperationsInput | string | null
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    views?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type articlesCreateManyInput = {
    id?: number
    title?: string | null
    content?: string | null
    imageUrl?: string | null
    views?: number
    userId: number
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type articlesUpdateManyMutationInput = {
    title?: NullableStringFieldUpdateOperationsInput | string | null
    content?: NullableStringFieldUpdateOperationsInput | string | null
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    views?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type articlesUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    title?: NullableStringFieldUpdateOperationsInput | string | null
    content?: NullableStringFieldUpdateOperationsInput | string | null
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    views?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type chatgroupmembersCreateInput = {
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    users?: usersCreateNestedOneWithoutChatgroupmembersInput
    chatgroups?: chatgroupsCreateNestedOneWithoutChatgroupmembersInput
  }

  export type chatgroupmembersUncheckedCreateInput = {
    id?: number
    userId?: number | null
    chatGroupId?: number | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type chatgroupmembersUpdateInput = {
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    users?: usersUpdateOneWithoutChatgroupmembersNestedInput
    chatgroups?: chatgroupsUpdateOneWithoutChatgroupmembersNestedInput
  }

  export type chatgroupmembersUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: NullableIntFieldUpdateOperationsInput | number | null
    chatGroupId?: NullableIntFieldUpdateOperationsInput | number | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type chatgroupmembersCreateManyInput = {
    id?: number
    userId?: number | null
    chatGroupId?: number | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type chatgroupmembersUpdateManyMutationInput = {
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type chatgroupmembersUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: NullableIntFieldUpdateOperationsInput | number | null
    chatGroupId?: NullableIntFieldUpdateOperationsInput | number | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type chatgroupsCreateInput = {
    keyForChatOne?: string | null
    name?: string | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    chatgroupmembers?: chatgroupmembersCreateNestedManyWithoutChatgroupsInput
    users?: usersCreateNestedOneWithoutChatgroupsInput
    chatmessages?: chatmessagesCreateNestedManyWithoutChatgroupsInput
  }

  export type chatgroupsUncheckedCreateInput = {
    id?: number
    keyForChatOne?: string | null
    name?: string | null
    ownerId?: number | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    chatgroupmembers?: chatgroupmembersUncheckedCreateNestedManyWithoutChatgroupsInput
    chatmessages?: chatmessagesUncheckedCreateNestedManyWithoutChatgroupsInput
  }

  export type chatgroupsUpdateInput = {
    keyForChatOne?: NullableStringFieldUpdateOperationsInput | string | null
    name?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    chatgroupmembers?: chatgroupmembersUpdateManyWithoutChatgroupsNestedInput
    users?: usersUpdateOneWithoutChatgroupsNestedInput
    chatmessages?: chatmessagesUpdateManyWithoutChatgroupsNestedInput
  }

  export type chatgroupsUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    keyForChatOne?: NullableStringFieldUpdateOperationsInput | string | null
    name?: NullableStringFieldUpdateOperationsInput | string | null
    ownerId?: NullableIntFieldUpdateOperationsInput | number | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    chatgroupmembers?: chatgroupmembersUncheckedUpdateManyWithoutChatgroupsNestedInput
    chatmessages?: chatmessagesUncheckedUpdateManyWithoutChatgroupsNestedInput
  }

  export type chatgroupsCreateManyInput = {
    id?: number
    keyForChatOne?: string | null
    name?: string | null
    ownerId?: number | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type chatgroupsUpdateManyMutationInput = {
    keyForChatOne?: NullableStringFieldUpdateOperationsInput | string | null
    name?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type chatgroupsUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    keyForChatOne?: NullableStringFieldUpdateOperationsInput | string | null
    name?: NullableStringFieldUpdateOperationsInput | string | null
    ownerId?: NullableIntFieldUpdateOperationsInput | number | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type chatmessagesCreateInput = {
    messageText?: string | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    chatgroups: chatgroupsCreateNestedOneWithoutChatmessagesInput
    users: usersCreateNestedOneWithoutChatmessagesInput
  }

  export type chatmessagesUncheckedCreateInput = {
    id?: number
    chatGroupId: number
    userIdSender: number
    messageText?: string | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type chatmessagesUpdateInput = {
    messageText?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    chatgroups?: chatgroupsUpdateOneRequiredWithoutChatmessagesNestedInput
    users?: usersUpdateOneRequiredWithoutChatmessagesNestedInput
  }

  export type chatmessagesUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    chatGroupId?: IntFieldUpdateOperationsInput | number
    userIdSender?: IntFieldUpdateOperationsInput | number
    messageText?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type chatmessagesCreateManyInput = {
    id?: number
    chatGroupId: number
    userIdSender: number
    messageText?: string | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type chatmessagesUpdateManyMutationInput = {
    messageText?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type chatmessagesUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    chatGroupId?: IntFieldUpdateOperationsInput | number
    userIdSender?: IntFieldUpdateOperationsInput | number
    messageText?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type chatsCreateInput = {
    message?: string | null
    roomId: string
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    users: usersCreateNestedOneWithoutChatsInput
  }

  export type chatsUncheckedCreateInput = {
    id?: number
    message?: string | null
    userId: number
    roomId: string
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type chatsUpdateInput = {
    message?: NullableStringFieldUpdateOperationsInput | string | null
    roomId?: StringFieldUpdateOperationsInput | string
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    users?: usersUpdateOneRequiredWithoutChatsNestedInput
  }

  export type chatsUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    message?: NullableStringFieldUpdateOperationsInput | string | null
    userId?: IntFieldUpdateOperationsInput | number
    roomId?: StringFieldUpdateOperationsInput | string
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type chatsCreateManyInput = {
    id?: number
    message?: string | null
    userId: number
    roomId: string
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type chatsUpdateManyMutationInput = {
    message?: NullableStringFieldUpdateOperationsInput | string | null
    roomId?: StringFieldUpdateOperationsInput | string
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type chatsUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    message?: NullableStringFieldUpdateOperationsInput | string | null
    userId?: IntFieldUpdateOperationsInput | number
    roomId?: StringFieldUpdateOperationsInput | string
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type permissionsCreateInput = {
    name: string
    endpoint: string
    method: string
    module: string
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    rolepermission?: rolepermissionCreateNestedManyWithoutPermissionsInput
  }

  export type permissionsUncheckedCreateInput = {
    id?: number
    name: string
    endpoint: string
    method: string
    module: string
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    rolepermission?: rolepermissionUncheckedCreateNestedManyWithoutPermissionsInput
  }

  export type permissionsUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    endpoint?: StringFieldUpdateOperationsInput | string
    method?: StringFieldUpdateOperationsInput | string
    module?: StringFieldUpdateOperationsInput | string
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    rolepermission?: rolepermissionUpdateManyWithoutPermissionsNestedInput
  }

  export type permissionsUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    endpoint?: StringFieldUpdateOperationsInput | string
    method?: StringFieldUpdateOperationsInput | string
    module?: StringFieldUpdateOperationsInput | string
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    rolepermission?: rolepermissionUncheckedUpdateManyWithoutPermissionsNestedInput
  }

  export type permissionsCreateManyInput = {
    id?: number
    name: string
    endpoint: string
    method: string
    module: string
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type permissionsUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    endpoint?: StringFieldUpdateOperationsInput | string
    method?: StringFieldUpdateOperationsInput | string
    module?: StringFieldUpdateOperationsInput | string
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type permissionsUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    endpoint?: StringFieldUpdateOperationsInput | string
    method?: StringFieldUpdateOperationsInput | string
    module?: StringFieldUpdateOperationsInput | string
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type rolepermissionCreateInput = {
    isActive?: boolean | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    roles: rolesCreateNestedOneWithoutRolepermissionInput
    permissions: permissionsCreateNestedOneWithoutRolepermissionInput
  }

  export type rolepermissionUncheckedCreateInput = {
    id?: number
    roleId: number
    permissionId: number
    isActive?: boolean | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type rolepermissionUpdateInput = {
    isActive?: NullableBoolFieldUpdateOperationsInput | boolean | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    roles?: rolesUpdateOneRequiredWithoutRolepermissionNestedInput
    permissions?: permissionsUpdateOneRequiredWithoutRolepermissionNestedInput
  }

  export type rolepermissionUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    roleId?: IntFieldUpdateOperationsInput | number
    permissionId?: IntFieldUpdateOperationsInput | number
    isActive?: NullableBoolFieldUpdateOperationsInput | boolean | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type rolepermissionCreateManyInput = {
    id?: number
    roleId: number
    permissionId: number
    isActive?: boolean | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type rolepermissionUpdateManyMutationInput = {
    isActive?: NullableBoolFieldUpdateOperationsInput | boolean | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type rolepermissionUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    roleId?: IntFieldUpdateOperationsInput | number
    permissionId?: IntFieldUpdateOperationsInput | number
    isActive?: NullableBoolFieldUpdateOperationsInput | boolean | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type rolesCreateInput = {
    name?: string | null
    description?: string | null
    isActive?: boolean | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    rolepermission?: rolepermissionCreateNestedManyWithoutRolesInput
    users?: usersCreateNestedManyWithoutRolesInput
  }

  export type rolesUncheckedCreateInput = {
    id?: number
    name?: string | null
    description?: string | null
    isActive?: boolean | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    rolepermission?: rolepermissionUncheckedCreateNestedManyWithoutRolesInput
    users?: usersUncheckedCreateNestedManyWithoutRolesInput
  }

  export type rolesUpdateInput = {
    name?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: NullableBoolFieldUpdateOperationsInput | boolean | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    rolepermission?: rolepermissionUpdateManyWithoutRolesNestedInput
    users?: usersUpdateManyWithoutRolesNestedInput
  }

  export type rolesUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: NullableBoolFieldUpdateOperationsInput | boolean | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    rolepermission?: rolepermissionUncheckedUpdateManyWithoutRolesNestedInput
    users?: usersUncheckedUpdateManyWithoutRolesNestedInput
  }

  export type rolesCreateManyInput = {
    id?: number
    name?: string | null
    description?: string | null
    isActive?: boolean | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type rolesUpdateManyMutationInput = {
    name?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: NullableBoolFieldUpdateOperationsInput | boolean | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type rolesUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: NullableBoolFieldUpdateOperationsInput | boolean | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type table_templateCreateInput = {
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type table_templateUncheckedCreateInput = {
    id?: number
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type table_templateUpdateInput = {
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type table_templateUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type table_templateCreateManyInput = {
    id?: number
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type table_templateUpdateManyMutationInput = {
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type table_templateUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type tblrolesCreateInput = {
    name: string
    description: string
    isActvie?: boolean | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type tblrolesUncheckedCreateInput = {
    id?: number
    name: string
    description: string
    isActvie?: boolean | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type tblrolesUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    isActvie?: NullableBoolFieldUpdateOperationsInput | boolean | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type tblrolesUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    isActvie?: NullableBoolFieldUpdateOperationsInput | boolean | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type tblrolesCreateManyInput = {
    id?: number
    name: string
    description: string
    isActvie?: boolean | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type tblrolesUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    isActvie?: NullableBoolFieldUpdateOperationsInput | boolean | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type tblrolesUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    isActvie?: NullableBoolFieldUpdateOperationsInput | boolean | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type usersCreateInput = {
    email: string
    fullName?: string | null
    avatar?: string | null
    password?: string | null
    facebookId?: string | null
    googleId?: string | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    chatgroupmembers?: chatgroupmembersCreateNestedManyWithoutUsersInput
    chatgroups?: chatgroupsCreateNestedManyWithoutUsersInput
    chatmessages?: chatmessagesCreateNestedManyWithoutUsersInput
    chats?: chatsCreateNestedManyWithoutUsersInput
    roles?: rolesCreateNestedOneWithoutUsersInput
  }

  export type usersUncheckedCreateInput = {
    id?: number
    email: string
    fullName?: string | null
    avatar?: string | null
    password?: string | null
    facebookId?: string | null
    googleId?: string | null
    roleId?: number
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    chatgroupmembers?: chatgroupmembersUncheckedCreateNestedManyWithoutUsersInput
    chatgroups?: chatgroupsUncheckedCreateNestedManyWithoutUsersInput
    chatmessages?: chatmessagesUncheckedCreateNestedManyWithoutUsersInput
    chats?: chatsUncheckedCreateNestedManyWithoutUsersInput
  }

  export type usersUpdateInput = {
    email?: StringFieldUpdateOperationsInput | string
    fullName?: NullableStringFieldUpdateOperationsInput | string | null
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    password?: NullableStringFieldUpdateOperationsInput | string | null
    facebookId?: NullableStringFieldUpdateOperationsInput | string | null
    googleId?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    chatgroupmembers?: chatgroupmembersUpdateManyWithoutUsersNestedInput
    chatgroups?: chatgroupsUpdateManyWithoutUsersNestedInput
    chatmessages?: chatmessagesUpdateManyWithoutUsersNestedInput
    chats?: chatsUpdateManyWithoutUsersNestedInput
    roles?: rolesUpdateOneRequiredWithoutUsersNestedInput
  }

  export type usersUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    email?: StringFieldUpdateOperationsInput | string
    fullName?: NullableStringFieldUpdateOperationsInput | string | null
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    password?: NullableStringFieldUpdateOperationsInput | string | null
    facebookId?: NullableStringFieldUpdateOperationsInput | string | null
    googleId?: NullableStringFieldUpdateOperationsInput | string | null
    roleId?: IntFieldUpdateOperationsInput | number
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    chatgroupmembers?: chatgroupmembersUncheckedUpdateManyWithoutUsersNestedInput
    chatgroups?: chatgroupsUncheckedUpdateManyWithoutUsersNestedInput
    chatmessages?: chatmessagesUncheckedUpdateManyWithoutUsersNestedInput
    chats?: chatsUncheckedUpdateManyWithoutUsersNestedInput
  }

  export type usersCreateManyInput = {
    id?: number
    email: string
    fullName?: string | null
    avatar?: string | null
    password?: string | null
    facebookId?: string | null
    googleId?: string | null
    roleId?: number
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type usersUpdateManyMutationInput = {
    email?: StringFieldUpdateOperationsInput | string
    fullName?: NullableStringFieldUpdateOperationsInput | string | null
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    password?: NullableStringFieldUpdateOperationsInput | string | null
    facebookId?: NullableStringFieldUpdateOperationsInput | string | null
    googleId?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type usersUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    email?: StringFieldUpdateOperationsInput | string
    fullName?: NullableStringFieldUpdateOperationsInput | string | null
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    password?: NullableStringFieldUpdateOperationsInput | string | null
    facebookId?: NullableStringFieldUpdateOperationsInput | string | null
    googleId?: NullableStringFieldUpdateOperationsInput | string | null
    roleId?: IntFieldUpdateOperationsInput | number
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type articlesOrderByRelevanceInput = {
    fields: articlesOrderByRelevanceFieldEnum | articlesOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type articlesCountOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    content?: SortOrder
    imageUrl?: SortOrder
    views?: SortOrder
    userId?: SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type articlesAvgOrderByAggregateInput = {
    id?: SortOrder
    views?: SortOrder
    userId?: SortOrder
    deletedBy?: SortOrder
  }

  export type articlesMaxOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    content?: SortOrder
    imageUrl?: SortOrder
    views?: SortOrder
    userId?: SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type articlesMinOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    content?: SortOrder
    imageUrl?: SortOrder
    views?: SortOrder
    userId?: SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type articlesSumOrderByAggregateInput = {
    id?: SortOrder
    views?: SortOrder
    userId?: SortOrder
    deletedBy?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type UsersNullableScalarRelationFilter = {
    is?: usersWhereInput | null
    isNot?: usersWhereInput | null
  }

  export type ChatgroupsNullableScalarRelationFilter = {
    is?: chatgroupsWhereInput | null
    isNot?: chatgroupsWhereInput | null
  }

  export type chatgroupmembersCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    chatGroupId?: SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type chatgroupmembersAvgOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    chatGroupId?: SortOrder
    deletedBy?: SortOrder
  }

  export type chatgroupmembersMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    chatGroupId?: SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type chatgroupmembersMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    chatGroupId?: SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type chatgroupmembersSumOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    chatGroupId?: SortOrder
    deletedBy?: SortOrder
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type ChatgroupmembersListRelationFilter = {
    every?: chatgroupmembersWhereInput
    some?: chatgroupmembersWhereInput
    none?: chatgroupmembersWhereInput
  }

  export type ChatmessagesListRelationFilter = {
    every?: chatmessagesWhereInput
    some?: chatmessagesWhereInput
    none?: chatmessagesWhereInput
  }

  export type chatgroupmembersOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type chatmessagesOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type chatgroupsOrderByRelevanceInput = {
    fields: chatgroupsOrderByRelevanceFieldEnum | chatgroupsOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type chatgroupsCountOrderByAggregateInput = {
    id?: SortOrder
    keyForChatOne?: SortOrder
    name?: SortOrder
    ownerId?: SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type chatgroupsAvgOrderByAggregateInput = {
    id?: SortOrder
    ownerId?: SortOrder
    deletedBy?: SortOrder
  }

  export type chatgroupsMaxOrderByAggregateInput = {
    id?: SortOrder
    keyForChatOne?: SortOrder
    name?: SortOrder
    ownerId?: SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type chatgroupsMinOrderByAggregateInput = {
    id?: SortOrder
    keyForChatOne?: SortOrder
    name?: SortOrder
    ownerId?: SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type chatgroupsSumOrderByAggregateInput = {
    id?: SortOrder
    ownerId?: SortOrder
    deletedBy?: SortOrder
  }

  export type ChatgroupsScalarRelationFilter = {
    is?: chatgroupsWhereInput
    isNot?: chatgroupsWhereInput
  }

  export type UsersScalarRelationFilter = {
    is?: usersWhereInput
    isNot?: usersWhereInput
  }

  export type chatmessagesOrderByRelevanceInput = {
    fields: chatmessagesOrderByRelevanceFieldEnum | chatmessagesOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type chatmessagesCountOrderByAggregateInput = {
    id?: SortOrder
    chatGroupId?: SortOrder
    userIdSender?: SortOrder
    messageText?: SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type chatmessagesAvgOrderByAggregateInput = {
    id?: SortOrder
    chatGroupId?: SortOrder
    userIdSender?: SortOrder
    deletedBy?: SortOrder
  }

  export type chatmessagesMaxOrderByAggregateInput = {
    id?: SortOrder
    chatGroupId?: SortOrder
    userIdSender?: SortOrder
    messageText?: SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type chatmessagesMinOrderByAggregateInput = {
    id?: SortOrder
    chatGroupId?: SortOrder
    userIdSender?: SortOrder
    messageText?: SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type chatmessagesSumOrderByAggregateInput = {
    id?: SortOrder
    chatGroupId?: SortOrder
    userIdSender?: SortOrder
    deletedBy?: SortOrder
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type chatsOrderByRelevanceInput = {
    fields: chatsOrderByRelevanceFieldEnum | chatsOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type chatsCountOrderByAggregateInput = {
    id?: SortOrder
    message?: SortOrder
    userId?: SortOrder
    roomId?: SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type chatsAvgOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    deletedBy?: SortOrder
  }

  export type chatsMaxOrderByAggregateInput = {
    id?: SortOrder
    message?: SortOrder
    userId?: SortOrder
    roomId?: SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type chatsMinOrderByAggregateInput = {
    id?: SortOrder
    message?: SortOrder
    userId?: SortOrder
    roomId?: SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type chatsSumOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    deletedBy?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type RolepermissionListRelationFilter = {
    every?: rolepermissionWhereInput
    some?: rolepermissionWhereInput
    none?: rolepermissionWhereInput
  }

  export type rolepermissionOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type permissionsOrderByRelevanceInput = {
    fields: permissionsOrderByRelevanceFieldEnum | permissionsOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type permissionsCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    endpoint?: SortOrder
    method?: SortOrder
    module?: SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type permissionsAvgOrderByAggregateInput = {
    id?: SortOrder
    deletedBy?: SortOrder
  }

  export type permissionsMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    endpoint?: SortOrder
    method?: SortOrder
    module?: SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type permissionsMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    endpoint?: SortOrder
    method?: SortOrder
    module?: SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type permissionsSumOrderByAggregateInput = {
    id?: SortOrder
    deletedBy?: SortOrder
  }

  export type BoolNullableFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel> | null
    not?: NestedBoolNullableFilter<$PrismaModel> | boolean | null
  }

  export type RolesScalarRelationFilter = {
    is?: rolesWhereInput
    isNot?: rolesWhereInput
  }

  export type PermissionsScalarRelationFilter = {
    is?: permissionsWhereInput
    isNot?: permissionsWhereInput
  }

  export type rolepermissionCountOrderByAggregateInput = {
    id?: SortOrder
    roleId?: SortOrder
    permissionId?: SortOrder
    isActive?: SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type rolepermissionAvgOrderByAggregateInput = {
    id?: SortOrder
    roleId?: SortOrder
    permissionId?: SortOrder
    deletedBy?: SortOrder
  }

  export type rolepermissionMaxOrderByAggregateInput = {
    id?: SortOrder
    roleId?: SortOrder
    permissionId?: SortOrder
    isActive?: SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type rolepermissionMinOrderByAggregateInput = {
    id?: SortOrder
    roleId?: SortOrder
    permissionId?: SortOrder
    isActive?: SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type rolepermissionSumOrderByAggregateInput = {
    id?: SortOrder
    roleId?: SortOrder
    permissionId?: SortOrder
    deletedBy?: SortOrder
  }

  export type BoolNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel> | null
    not?: NestedBoolNullableWithAggregatesFilter<$PrismaModel> | boolean | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedBoolNullableFilter<$PrismaModel>
    _max?: NestedBoolNullableFilter<$PrismaModel>
  }

  export type UsersListRelationFilter = {
    every?: usersWhereInput
    some?: usersWhereInput
    none?: usersWhereInput
  }

  export type usersOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type rolesOrderByRelevanceInput = {
    fields: rolesOrderByRelevanceFieldEnum | rolesOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type rolesCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    isActive?: SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type rolesAvgOrderByAggregateInput = {
    id?: SortOrder
    deletedBy?: SortOrder
  }

  export type rolesMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    isActive?: SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type rolesMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    isActive?: SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type rolesSumOrderByAggregateInput = {
    id?: SortOrder
    deletedBy?: SortOrder
  }

  export type table_templateCountOrderByAggregateInput = {
    id?: SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type table_templateAvgOrderByAggregateInput = {
    id?: SortOrder
    deletedBy?: SortOrder
  }

  export type table_templateMaxOrderByAggregateInput = {
    id?: SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type table_templateMinOrderByAggregateInput = {
    id?: SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type table_templateSumOrderByAggregateInput = {
    id?: SortOrder
    deletedBy?: SortOrder
  }

  export type tblrolesOrderByRelevanceInput = {
    fields: tblrolesOrderByRelevanceFieldEnum | tblrolesOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type tblrolesCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    isActvie?: SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type tblrolesAvgOrderByAggregateInput = {
    id?: SortOrder
    deletedBy?: SortOrder
  }

  export type tblrolesMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    isActvie?: SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type tblrolesMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    isActvie?: SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type tblrolesSumOrderByAggregateInput = {
    id?: SortOrder
    deletedBy?: SortOrder
  }

  export type ChatgroupsListRelationFilter = {
    every?: chatgroupsWhereInput
    some?: chatgroupsWhereInput
    none?: chatgroupsWhereInput
  }

  export type ChatsListRelationFilter = {
    every?: chatsWhereInput
    some?: chatsWhereInput
    none?: chatsWhereInput
  }

  export type chatgroupsOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type chatsOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type usersOrderByRelevanceInput = {
    fields: usersOrderByRelevanceFieldEnum | usersOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type usersCountOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    fullName?: SortOrder
    avatar?: SortOrder
    password?: SortOrder
    facebookId?: SortOrder
    googleId?: SortOrder
    roleId?: SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type usersAvgOrderByAggregateInput = {
    id?: SortOrder
    roleId?: SortOrder
    deletedBy?: SortOrder
  }

  export type usersMaxOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    fullName?: SortOrder
    avatar?: SortOrder
    password?: SortOrder
    facebookId?: SortOrder
    googleId?: SortOrder
    roleId?: SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type usersMinOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    fullName?: SortOrder
    avatar?: SortOrder
    password?: SortOrder
    facebookId?: SortOrder
    googleId?: SortOrder
    roleId?: SortOrder
    deletedBy?: SortOrder
    isDeleted?: SortOrder
    deletedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type usersSumOrderByAggregateInput = {
    id?: SortOrder
    roleId?: SortOrder
    deletedBy?: SortOrder
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type usersCreateNestedOneWithoutChatgroupmembersInput = {
    create?: XOR<usersCreateWithoutChatgroupmembersInput, usersUncheckedCreateWithoutChatgroupmembersInput>
    connectOrCreate?: usersCreateOrConnectWithoutChatgroupmembersInput
    connect?: usersWhereUniqueInput
  }

  export type chatgroupsCreateNestedOneWithoutChatgroupmembersInput = {
    create?: XOR<chatgroupsCreateWithoutChatgroupmembersInput, chatgroupsUncheckedCreateWithoutChatgroupmembersInput>
    connectOrCreate?: chatgroupsCreateOrConnectWithoutChatgroupmembersInput
    connect?: chatgroupsWhereUniqueInput
  }

  export type usersUpdateOneWithoutChatgroupmembersNestedInput = {
    create?: XOR<usersCreateWithoutChatgroupmembersInput, usersUncheckedCreateWithoutChatgroupmembersInput>
    connectOrCreate?: usersCreateOrConnectWithoutChatgroupmembersInput
    upsert?: usersUpsertWithoutChatgroupmembersInput
    disconnect?: usersWhereInput | boolean
    delete?: usersWhereInput | boolean
    connect?: usersWhereUniqueInput
    update?: XOR<XOR<usersUpdateToOneWithWhereWithoutChatgroupmembersInput, usersUpdateWithoutChatgroupmembersInput>, usersUncheckedUpdateWithoutChatgroupmembersInput>
  }

  export type chatgroupsUpdateOneWithoutChatgroupmembersNestedInput = {
    create?: XOR<chatgroupsCreateWithoutChatgroupmembersInput, chatgroupsUncheckedCreateWithoutChatgroupmembersInput>
    connectOrCreate?: chatgroupsCreateOrConnectWithoutChatgroupmembersInput
    upsert?: chatgroupsUpsertWithoutChatgroupmembersInput
    disconnect?: chatgroupsWhereInput | boolean
    delete?: chatgroupsWhereInput | boolean
    connect?: chatgroupsWhereUniqueInput
    update?: XOR<XOR<chatgroupsUpdateToOneWithWhereWithoutChatgroupmembersInput, chatgroupsUpdateWithoutChatgroupmembersInput>, chatgroupsUncheckedUpdateWithoutChatgroupmembersInput>
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type chatgroupmembersCreateNestedManyWithoutChatgroupsInput = {
    create?: XOR<chatgroupmembersCreateWithoutChatgroupsInput, chatgroupmembersUncheckedCreateWithoutChatgroupsInput> | chatgroupmembersCreateWithoutChatgroupsInput[] | chatgroupmembersUncheckedCreateWithoutChatgroupsInput[]
    connectOrCreate?: chatgroupmembersCreateOrConnectWithoutChatgroupsInput | chatgroupmembersCreateOrConnectWithoutChatgroupsInput[]
    createMany?: chatgroupmembersCreateManyChatgroupsInputEnvelope
    connect?: chatgroupmembersWhereUniqueInput | chatgroupmembersWhereUniqueInput[]
  }

  export type usersCreateNestedOneWithoutChatgroupsInput = {
    create?: XOR<usersCreateWithoutChatgroupsInput, usersUncheckedCreateWithoutChatgroupsInput>
    connectOrCreate?: usersCreateOrConnectWithoutChatgroupsInput
    connect?: usersWhereUniqueInput
  }

  export type chatmessagesCreateNestedManyWithoutChatgroupsInput = {
    create?: XOR<chatmessagesCreateWithoutChatgroupsInput, chatmessagesUncheckedCreateWithoutChatgroupsInput> | chatmessagesCreateWithoutChatgroupsInput[] | chatmessagesUncheckedCreateWithoutChatgroupsInput[]
    connectOrCreate?: chatmessagesCreateOrConnectWithoutChatgroupsInput | chatmessagesCreateOrConnectWithoutChatgroupsInput[]
    createMany?: chatmessagesCreateManyChatgroupsInputEnvelope
    connect?: chatmessagesWhereUniqueInput | chatmessagesWhereUniqueInput[]
  }

  export type chatgroupmembersUncheckedCreateNestedManyWithoutChatgroupsInput = {
    create?: XOR<chatgroupmembersCreateWithoutChatgroupsInput, chatgroupmembersUncheckedCreateWithoutChatgroupsInput> | chatgroupmembersCreateWithoutChatgroupsInput[] | chatgroupmembersUncheckedCreateWithoutChatgroupsInput[]
    connectOrCreate?: chatgroupmembersCreateOrConnectWithoutChatgroupsInput | chatgroupmembersCreateOrConnectWithoutChatgroupsInput[]
    createMany?: chatgroupmembersCreateManyChatgroupsInputEnvelope
    connect?: chatgroupmembersWhereUniqueInput | chatgroupmembersWhereUniqueInput[]
  }

  export type chatmessagesUncheckedCreateNestedManyWithoutChatgroupsInput = {
    create?: XOR<chatmessagesCreateWithoutChatgroupsInput, chatmessagesUncheckedCreateWithoutChatgroupsInput> | chatmessagesCreateWithoutChatgroupsInput[] | chatmessagesUncheckedCreateWithoutChatgroupsInput[]
    connectOrCreate?: chatmessagesCreateOrConnectWithoutChatgroupsInput | chatmessagesCreateOrConnectWithoutChatgroupsInput[]
    createMany?: chatmessagesCreateManyChatgroupsInputEnvelope
    connect?: chatmessagesWhereUniqueInput | chatmessagesWhereUniqueInput[]
  }

  export type chatgroupmembersUpdateManyWithoutChatgroupsNestedInput = {
    create?: XOR<chatgroupmembersCreateWithoutChatgroupsInput, chatgroupmembersUncheckedCreateWithoutChatgroupsInput> | chatgroupmembersCreateWithoutChatgroupsInput[] | chatgroupmembersUncheckedCreateWithoutChatgroupsInput[]
    connectOrCreate?: chatgroupmembersCreateOrConnectWithoutChatgroupsInput | chatgroupmembersCreateOrConnectWithoutChatgroupsInput[]
    upsert?: chatgroupmembersUpsertWithWhereUniqueWithoutChatgroupsInput | chatgroupmembersUpsertWithWhereUniqueWithoutChatgroupsInput[]
    createMany?: chatgroupmembersCreateManyChatgroupsInputEnvelope
    set?: chatgroupmembersWhereUniqueInput | chatgroupmembersWhereUniqueInput[]
    disconnect?: chatgroupmembersWhereUniqueInput | chatgroupmembersWhereUniqueInput[]
    delete?: chatgroupmembersWhereUniqueInput | chatgroupmembersWhereUniqueInput[]
    connect?: chatgroupmembersWhereUniqueInput | chatgroupmembersWhereUniqueInput[]
    update?: chatgroupmembersUpdateWithWhereUniqueWithoutChatgroupsInput | chatgroupmembersUpdateWithWhereUniqueWithoutChatgroupsInput[]
    updateMany?: chatgroupmembersUpdateManyWithWhereWithoutChatgroupsInput | chatgroupmembersUpdateManyWithWhereWithoutChatgroupsInput[]
    deleteMany?: chatgroupmembersScalarWhereInput | chatgroupmembersScalarWhereInput[]
  }

  export type usersUpdateOneWithoutChatgroupsNestedInput = {
    create?: XOR<usersCreateWithoutChatgroupsInput, usersUncheckedCreateWithoutChatgroupsInput>
    connectOrCreate?: usersCreateOrConnectWithoutChatgroupsInput
    upsert?: usersUpsertWithoutChatgroupsInput
    disconnect?: usersWhereInput | boolean
    delete?: usersWhereInput | boolean
    connect?: usersWhereUniqueInput
    update?: XOR<XOR<usersUpdateToOneWithWhereWithoutChatgroupsInput, usersUpdateWithoutChatgroupsInput>, usersUncheckedUpdateWithoutChatgroupsInput>
  }

  export type chatmessagesUpdateManyWithoutChatgroupsNestedInput = {
    create?: XOR<chatmessagesCreateWithoutChatgroupsInput, chatmessagesUncheckedCreateWithoutChatgroupsInput> | chatmessagesCreateWithoutChatgroupsInput[] | chatmessagesUncheckedCreateWithoutChatgroupsInput[]
    connectOrCreate?: chatmessagesCreateOrConnectWithoutChatgroupsInput | chatmessagesCreateOrConnectWithoutChatgroupsInput[]
    upsert?: chatmessagesUpsertWithWhereUniqueWithoutChatgroupsInput | chatmessagesUpsertWithWhereUniqueWithoutChatgroupsInput[]
    createMany?: chatmessagesCreateManyChatgroupsInputEnvelope
    set?: chatmessagesWhereUniqueInput | chatmessagesWhereUniqueInput[]
    disconnect?: chatmessagesWhereUniqueInput | chatmessagesWhereUniqueInput[]
    delete?: chatmessagesWhereUniqueInput | chatmessagesWhereUniqueInput[]
    connect?: chatmessagesWhereUniqueInput | chatmessagesWhereUniqueInput[]
    update?: chatmessagesUpdateWithWhereUniqueWithoutChatgroupsInput | chatmessagesUpdateWithWhereUniqueWithoutChatgroupsInput[]
    updateMany?: chatmessagesUpdateManyWithWhereWithoutChatgroupsInput | chatmessagesUpdateManyWithWhereWithoutChatgroupsInput[]
    deleteMany?: chatmessagesScalarWhereInput | chatmessagesScalarWhereInput[]
  }

  export type chatgroupmembersUncheckedUpdateManyWithoutChatgroupsNestedInput = {
    create?: XOR<chatgroupmembersCreateWithoutChatgroupsInput, chatgroupmembersUncheckedCreateWithoutChatgroupsInput> | chatgroupmembersCreateWithoutChatgroupsInput[] | chatgroupmembersUncheckedCreateWithoutChatgroupsInput[]
    connectOrCreate?: chatgroupmembersCreateOrConnectWithoutChatgroupsInput | chatgroupmembersCreateOrConnectWithoutChatgroupsInput[]
    upsert?: chatgroupmembersUpsertWithWhereUniqueWithoutChatgroupsInput | chatgroupmembersUpsertWithWhereUniqueWithoutChatgroupsInput[]
    createMany?: chatgroupmembersCreateManyChatgroupsInputEnvelope
    set?: chatgroupmembersWhereUniqueInput | chatgroupmembersWhereUniqueInput[]
    disconnect?: chatgroupmembersWhereUniqueInput | chatgroupmembersWhereUniqueInput[]
    delete?: chatgroupmembersWhereUniqueInput | chatgroupmembersWhereUniqueInput[]
    connect?: chatgroupmembersWhereUniqueInput | chatgroupmembersWhereUniqueInput[]
    update?: chatgroupmembersUpdateWithWhereUniqueWithoutChatgroupsInput | chatgroupmembersUpdateWithWhereUniqueWithoutChatgroupsInput[]
    updateMany?: chatgroupmembersUpdateManyWithWhereWithoutChatgroupsInput | chatgroupmembersUpdateManyWithWhereWithoutChatgroupsInput[]
    deleteMany?: chatgroupmembersScalarWhereInput | chatgroupmembersScalarWhereInput[]
  }

  export type chatmessagesUncheckedUpdateManyWithoutChatgroupsNestedInput = {
    create?: XOR<chatmessagesCreateWithoutChatgroupsInput, chatmessagesUncheckedCreateWithoutChatgroupsInput> | chatmessagesCreateWithoutChatgroupsInput[] | chatmessagesUncheckedCreateWithoutChatgroupsInput[]
    connectOrCreate?: chatmessagesCreateOrConnectWithoutChatgroupsInput | chatmessagesCreateOrConnectWithoutChatgroupsInput[]
    upsert?: chatmessagesUpsertWithWhereUniqueWithoutChatgroupsInput | chatmessagesUpsertWithWhereUniqueWithoutChatgroupsInput[]
    createMany?: chatmessagesCreateManyChatgroupsInputEnvelope
    set?: chatmessagesWhereUniqueInput | chatmessagesWhereUniqueInput[]
    disconnect?: chatmessagesWhereUniqueInput | chatmessagesWhereUniqueInput[]
    delete?: chatmessagesWhereUniqueInput | chatmessagesWhereUniqueInput[]
    connect?: chatmessagesWhereUniqueInput | chatmessagesWhereUniqueInput[]
    update?: chatmessagesUpdateWithWhereUniqueWithoutChatgroupsInput | chatmessagesUpdateWithWhereUniqueWithoutChatgroupsInput[]
    updateMany?: chatmessagesUpdateManyWithWhereWithoutChatgroupsInput | chatmessagesUpdateManyWithWhereWithoutChatgroupsInput[]
    deleteMany?: chatmessagesScalarWhereInput | chatmessagesScalarWhereInput[]
  }

  export type chatgroupsCreateNestedOneWithoutChatmessagesInput = {
    create?: XOR<chatgroupsCreateWithoutChatmessagesInput, chatgroupsUncheckedCreateWithoutChatmessagesInput>
    connectOrCreate?: chatgroupsCreateOrConnectWithoutChatmessagesInput
    connect?: chatgroupsWhereUniqueInput
  }

  export type usersCreateNestedOneWithoutChatmessagesInput = {
    create?: XOR<usersCreateWithoutChatmessagesInput, usersUncheckedCreateWithoutChatmessagesInput>
    connectOrCreate?: usersCreateOrConnectWithoutChatmessagesInput
    connect?: usersWhereUniqueInput
  }

  export type chatgroupsUpdateOneRequiredWithoutChatmessagesNestedInput = {
    create?: XOR<chatgroupsCreateWithoutChatmessagesInput, chatgroupsUncheckedCreateWithoutChatmessagesInput>
    connectOrCreate?: chatgroupsCreateOrConnectWithoutChatmessagesInput
    upsert?: chatgroupsUpsertWithoutChatmessagesInput
    connect?: chatgroupsWhereUniqueInput
    update?: XOR<XOR<chatgroupsUpdateToOneWithWhereWithoutChatmessagesInput, chatgroupsUpdateWithoutChatmessagesInput>, chatgroupsUncheckedUpdateWithoutChatmessagesInput>
  }

  export type usersUpdateOneRequiredWithoutChatmessagesNestedInput = {
    create?: XOR<usersCreateWithoutChatmessagesInput, usersUncheckedCreateWithoutChatmessagesInput>
    connectOrCreate?: usersCreateOrConnectWithoutChatmessagesInput
    upsert?: usersUpsertWithoutChatmessagesInput
    connect?: usersWhereUniqueInput
    update?: XOR<XOR<usersUpdateToOneWithWhereWithoutChatmessagesInput, usersUpdateWithoutChatmessagesInput>, usersUncheckedUpdateWithoutChatmessagesInput>
  }

  export type usersCreateNestedOneWithoutChatsInput = {
    create?: XOR<usersCreateWithoutChatsInput, usersUncheckedCreateWithoutChatsInput>
    connectOrCreate?: usersCreateOrConnectWithoutChatsInput
    connect?: usersWhereUniqueInput
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type usersUpdateOneRequiredWithoutChatsNestedInput = {
    create?: XOR<usersCreateWithoutChatsInput, usersUncheckedCreateWithoutChatsInput>
    connectOrCreate?: usersCreateOrConnectWithoutChatsInput
    upsert?: usersUpsertWithoutChatsInput
    connect?: usersWhereUniqueInput
    update?: XOR<XOR<usersUpdateToOneWithWhereWithoutChatsInput, usersUpdateWithoutChatsInput>, usersUncheckedUpdateWithoutChatsInput>
  }

  export type rolepermissionCreateNestedManyWithoutPermissionsInput = {
    create?: XOR<rolepermissionCreateWithoutPermissionsInput, rolepermissionUncheckedCreateWithoutPermissionsInput> | rolepermissionCreateWithoutPermissionsInput[] | rolepermissionUncheckedCreateWithoutPermissionsInput[]
    connectOrCreate?: rolepermissionCreateOrConnectWithoutPermissionsInput | rolepermissionCreateOrConnectWithoutPermissionsInput[]
    createMany?: rolepermissionCreateManyPermissionsInputEnvelope
    connect?: rolepermissionWhereUniqueInput | rolepermissionWhereUniqueInput[]
  }

  export type rolepermissionUncheckedCreateNestedManyWithoutPermissionsInput = {
    create?: XOR<rolepermissionCreateWithoutPermissionsInput, rolepermissionUncheckedCreateWithoutPermissionsInput> | rolepermissionCreateWithoutPermissionsInput[] | rolepermissionUncheckedCreateWithoutPermissionsInput[]
    connectOrCreate?: rolepermissionCreateOrConnectWithoutPermissionsInput | rolepermissionCreateOrConnectWithoutPermissionsInput[]
    createMany?: rolepermissionCreateManyPermissionsInputEnvelope
    connect?: rolepermissionWhereUniqueInput | rolepermissionWhereUniqueInput[]
  }

  export type rolepermissionUpdateManyWithoutPermissionsNestedInput = {
    create?: XOR<rolepermissionCreateWithoutPermissionsInput, rolepermissionUncheckedCreateWithoutPermissionsInput> | rolepermissionCreateWithoutPermissionsInput[] | rolepermissionUncheckedCreateWithoutPermissionsInput[]
    connectOrCreate?: rolepermissionCreateOrConnectWithoutPermissionsInput | rolepermissionCreateOrConnectWithoutPermissionsInput[]
    upsert?: rolepermissionUpsertWithWhereUniqueWithoutPermissionsInput | rolepermissionUpsertWithWhereUniqueWithoutPermissionsInput[]
    createMany?: rolepermissionCreateManyPermissionsInputEnvelope
    set?: rolepermissionWhereUniqueInput | rolepermissionWhereUniqueInput[]
    disconnect?: rolepermissionWhereUniqueInput | rolepermissionWhereUniqueInput[]
    delete?: rolepermissionWhereUniqueInput | rolepermissionWhereUniqueInput[]
    connect?: rolepermissionWhereUniqueInput | rolepermissionWhereUniqueInput[]
    update?: rolepermissionUpdateWithWhereUniqueWithoutPermissionsInput | rolepermissionUpdateWithWhereUniqueWithoutPermissionsInput[]
    updateMany?: rolepermissionUpdateManyWithWhereWithoutPermissionsInput | rolepermissionUpdateManyWithWhereWithoutPermissionsInput[]
    deleteMany?: rolepermissionScalarWhereInput | rolepermissionScalarWhereInput[]
  }

  export type rolepermissionUncheckedUpdateManyWithoutPermissionsNestedInput = {
    create?: XOR<rolepermissionCreateWithoutPermissionsInput, rolepermissionUncheckedCreateWithoutPermissionsInput> | rolepermissionCreateWithoutPermissionsInput[] | rolepermissionUncheckedCreateWithoutPermissionsInput[]
    connectOrCreate?: rolepermissionCreateOrConnectWithoutPermissionsInput | rolepermissionCreateOrConnectWithoutPermissionsInput[]
    upsert?: rolepermissionUpsertWithWhereUniqueWithoutPermissionsInput | rolepermissionUpsertWithWhereUniqueWithoutPermissionsInput[]
    createMany?: rolepermissionCreateManyPermissionsInputEnvelope
    set?: rolepermissionWhereUniqueInput | rolepermissionWhereUniqueInput[]
    disconnect?: rolepermissionWhereUniqueInput | rolepermissionWhereUniqueInput[]
    delete?: rolepermissionWhereUniqueInput | rolepermissionWhereUniqueInput[]
    connect?: rolepermissionWhereUniqueInput | rolepermissionWhereUniqueInput[]
    update?: rolepermissionUpdateWithWhereUniqueWithoutPermissionsInput | rolepermissionUpdateWithWhereUniqueWithoutPermissionsInput[]
    updateMany?: rolepermissionUpdateManyWithWhereWithoutPermissionsInput | rolepermissionUpdateManyWithWhereWithoutPermissionsInput[]
    deleteMany?: rolepermissionScalarWhereInput | rolepermissionScalarWhereInput[]
  }

  export type rolesCreateNestedOneWithoutRolepermissionInput = {
    create?: XOR<rolesCreateWithoutRolepermissionInput, rolesUncheckedCreateWithoutRolepermissionInput>
    connectOrCreate?: rolesCreateOrConnectWithoutRolepermissionInput
    connect?: rolesWhereUniqueInput
  }

  export type permissionsCreateNestedOneWithoutRolepermissionInput = {
    create?: XOR<permissionsCreateWithoutRolepermissionInput, permissionsUncheckedCreateWithoutRolepermissionInput>
    connectOrCreate?: permissionsCreateOrConnectWithoutRolepermissionInput
    connect?: permissionsWhereUniqueInput
  }

  export type NullableBoolFieldUpdateOperationsInput = {
    set?: boolean | null
  }

  export type rolesUpdateOneRequiredWithoutRolepermissionNestedInput = {
    create?: XOR<rolesCreateWithoutRolepermissionInput, rolesUncheckedCreateWithoutRolepermissionInput>
    connectOrCreate?: rolesCreateOrConnectWithoutRolepermissionInput
    upsert?: rolesUpsertWithoutRolepermissionInput
    connect?: rolesWhereUniqueInput
    update?: XOR<XOR<rolesUpdateToOneWithWhereWithoutRolepermissionInput, rolesUpdateWithoutRolepermissionInput>, rolesUncheckedUpdateWithoutRolepermissionInput>
  }

  export type permissionsUpdateOneRequiredWithoutRolepermissionNestedInput = {
    create?: XOR<permissionsCreateWithoutRolepermissionInput, permissionsUncheckedCreateWithoutRolepermissionInput>
    connectOrCreate?: permissionsCreateOrConnectWithoutRolepermissionInput
    upsert?: permissionsUpsertWithoutRolepermissionInput
    connect?: permissionsWhereUniqueInput
    update?: XOR<XOR<permissionsUpdateToOneWithWhereWithoutRolepermissionInput, permissionsUpdateWithoutRolepermissionInput>, permissionsUncheckedUpdateWithoutRolepermissionInput>
  }

  export type rolepermissionCreateNestedManyWithoutRolesInput = {
    create?: XOR<rolepermissionCreateWithoutRolesInput, rolepermissionUncheckedCreateWithoutRolesInput> | rolepermissionCreateWithoutRolesInput[] | rolepermissionUncheckedCreateWithoutRolesInput[]
    connectOrCreate?: rolepermissionCreateOrConnectWithoutRolesInput | rolepermissionCreateOrConnectWithoutRolesInput[]
    createMany?: rolepermissionCreateManyRolesInputEnvelope
    connect?: rolepermissionWhereUniqueInput | rolepermissionWhereUniqueInput[]
  }

  export type usersCreateNestedManyWithoutRolesInput = {
    create?: XOR<usersCreateWithoutRolesInput, usersUncheckedCreateWithoutRolesInput> | usersCreateWithoutRolesInput[] | usersUncheckedCreateWithoutRolesInput[]
    connectOrCreate?: usersCreateOrConnectWithoutRolesInput | usersCreateOrConnectWithoutRolesInput[]
    createMany?: usersCreateManyRolesInputEnvelope
    connect?: usersWhereUniqueInput | usersWhereUniqueInput[]
  }

  export type rolepermissionUncheckedCreateNestedManyWithoutRolesInput = {
    create?: XOR<rolepermissionCreateWithoutRolesInput, rolepermissionUncheckedCreateWithoutRolesInput> | rolepermissionCreateWithoutRolesInput[] | rolepermissionUncheckedCreateWithoutRolesInput[]
    connectOrCreate?: rolepermissionCreateOrConnectWithoutRolesInput | rolepermissionCreateOrConnectWithoutRolesInput[]
    createMany?: rolepermissionCreateManyRolesInputEnvelope
    connect?: rolepermissionWhereUniqueInput | rolepermissionWhereUniqueInput[]
  }

  export type usersUncheckedCreateNestedManyWithoutRolesInput = {
    create?: XOR<usersCreateWithoutRolesInput, usersUncheckedCreateWithoutRolesInput> | usersCreateWithoutRolesInput[] | usersUncheckedCreateWithoutRolesInput[]
    connectOrCreate?: usersCreateOrConnectWithoutRolesInput | usersCreateOrConnectWithoutRolesInput[]
    createMany?: usersCreateManyRolesInputEnvelope
    connect?: usersWhereUniqueInput | usersWhereUniqueInput[]
  }

  export type rolepermissionUpdateManyWithoutRolesNestedInput = {
    create?: XOR<rolepermissionCreateWithoutRolesInput, rolepermissionUncheckedCreateWithoutRolesInput> | rolepermissionCreateWithoutRolesInput[] | rolepermissionUncheckedCreateWithoutRolesInput[]
    connectOrCreate?: rolepermissionCreateOrConnectWithoutRolesInput | rolepermissionCreateOrConnectWithoutRolesInput[]
    upsert?: rolepermissionUpsertWithWhereUniqueWithoutRolesInput | rolepermissionUpsertWithWhereUniqueWithoutRolesInput[]
    createMany?: rolepermissionCreateManyRolesInputEnvelope
    set?: rolepermissionWhereUniqueInput | rolepermissionWhereUniqueInput[]
    disconnect?: rolepermissionWhereUniqueInput | rolepermissionWhereUniqueInput[]
    delete?: rolepermissionWhereUniqueInput | rolepermissionWhereUniqueInput[]
    connect?: rolepermissionWhereUniqueInput | rolepermissionWhereUniqueInput[]
    update?: rolepermissionUpdateWithWhereUniqueWithoutRolesInput | rolepermissionUpdateWithWhereUniqueWithoutRolesInput[]
    updateMany?: rolepermissionUpdateManyWithWhereWithoutRolesInput | rolepermissionUpdateManyWithWhereWithoutRolesInput[]
    deleteMany?: rolepermissionScalarWhereInput | rolepermissionScalarWhereInput[]
  }

  export type usersUpdateManyWithoutRolesNestedInput = {
    create?: XOR<usersCreateWithoutRolesInput, usersUncheckedCreateWithoutRolesInput> | usersCreateWithoutRolesInput[] | usersUncheckedCreateWithoutRolesInput[]
    connectOrCreate?: usersCreateOrConnectWithoutRolesInput | usersCreateOrConnectWithoutRolesInput[]
    upsert?: usersUpsertWithWhereUniqueWithoutRolesInput | usersUpsertWithWhereUniqueWithoutRolesInput[]
    createMany?: usersCreateManyRolesInputEnvelope
    set?: usersWhereUniqueInput | usersWhereUniqueInput[]
    disconnect?: usersWhereUniqueInput | usersWhereUniqueInput[]
    delete?: usersWhereUniqueInput | usersWhereUniqueInput[]
    connect?: usersWhereUniqueInput | usersWhereUniqueInput[]
    update?: usersUpdateWithWhereUniqueWithoutRolesInput | usersUpdateWithWhereUniqueWithoutRolesInput[]
    updateMany?: usersUpdateManyWithWhereWithoutRolesInput | usersUpdateManyWithWhereWithoutRolesInput[]
    deleteMany?: usersScalarWhereInput | usersScalarWhereInput[]
  }

  export type rolepermissionUncheckedUpdateManyWithoutRolesNestedInput = {
    create?: XOR<rolepermissionCreateWithoutRolesInput, rolepermissionUncheckedCreateWithoutRolesInput> | rolepermissionCreateWithoutRolesInput[] | rolepermissionUncheckedCreateWithoutRolesInput[]
    connectOrCreate?: rolepermissionCreateOrConnectWithoutRolesInput | rolepermissionCreateOrConnectWithoutRolesInput[]
    upsert?: rolepermissionUpsertWithWhereUniqueWithoutRolesInput | rolepermissionUpsertWithWhereUniqueWithoutRolesInput[]
    createMany?: rolepermissionCreateManyRolesInputEnvelope
    set?: rolepermissionWhereUniqueInput | rolepermissionWhereUniqueInput[]
    disconnect?: rolepermissionWhereUniqueInput | rolepermissionWhereUniqueInput[]
    delete?: rolepermissionWhereUniqueInput | rolepermissionWhereUniqueInput[]
    connect?: rolepermissionWhereUniqueInput | rolepermissionWhereUniqueInput[]
    update?: rolepermissionUpdateWithWhereUniqueWithoutRolesInput | rolepermissionUpdateWithWhereUniqueWithoutRolesInput[]
    updateMany?: rolepermissionUpdateManyWithWhereWithoutRolesInput | rolepermissionUpdateManyWithWhereWithoutRolesInput[]
    deleteMany?: rolepermissionScalarWhereInput | rolepermissionScalarWhereInput[]
  }

  export type usersUncheckedUpdateManyWithoutRolesNestedInput = {
    create?: XOR<usersCreateWithoutRolesInput, usersUncheckedCreateWithoutRolesInput> | usersCreateWithoutRolesInput[] | usersUncheckedCreateWithoutRolesInput[]
    connectOrCreate?: usersCreateOrConnectWithoutRolesInput | usersCreateOrConnectWithoutRolesInput[]
    upsert?: usersUpsertWithWhereUniqueWithoutRolesInput | usersUpsertWithWhereUniqueWithoutRolesInput[]
    createMany?: usersCreateManyRolesInputEnvelope
    set?: usersWhereUniqueInput | usersWhereUniqueInput[]
    disconnect?: usersWhereUniqueInput | usersWhereUniqueInput[]
    delete?: usersWhereUniqueInput | usersWhereUniqueInput[]
    connect?: usersWhereUniqueInput | usersWhereUniqueInput[]
    update?: usersUpdateWithWhereUniqueWithoutRolesInput | usersUpdateWithWhereUniqueWithoutRolesInput[]
    updateMany?: usersUpdateManyWithWhereWithoutRolesInput | usersUpdateManyWithWhereWithoutRolesInput[]
    deleteMany?: usersScalarWhereInput | usersScalarWhereInput[]
  }

  export type chatgroupmembersCreateNestedManyWithoutUsersInput = {
    create?: XOR<chatgroupmembersCreateWithoutUsersInput, chatgroupmembersUncheckedCreateWithoutUsersInput> | chatgroupmembersCreateWithoutUsersInput[] | chatgroupmembersUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: chatgroupmembersCreateOrConnectWithoutUsersInput | chatgroupmembersCreateOrConnectWithoutUsersInput[]
    createMany?: chatgroupmembersCreateManyUsersInputEnvelope
    connect?: chatgroupmembersWhereUniqueInput | chatgroupmembersWhereUniqueInput[]
  }

  export type chatgroupsCreateNestedManyWithoutUsersInput = {
    create?: XOR<chatgroupsCreateWithoutUsersInput, chatgroupsUncheckedCreateWithoutUsersInput> | chatgroupsCreateWithoutUsersInput[] | chatgroupsUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: chatgroupsCreateOrConnectWithoutUsersInput | chatgroupsCreateOrConnectWithoutUsersInput[]
    createMany?: chatgroupsCreateManyUsersInputEnvelope
    connect?: chatgroupsWhereUniqueInput | chatgroupsWhereUniqueInput[]
  }

  export type chatmessagesCreateNestedManyWithoutUsersInput = {
    create?: XOR<chatmessagesCreateWithoutUsersInput, chatmessagesUncheckedCreateWithoutUsersInput> | chatmessagesCreateWithoutUsersInput[] | chatmessagesUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: chatmessagesCreateOrConnectWithoutUsersInput | chatmessagesCreateOrConnectWithoutUsersInput[]
    createMany?: chatmessagesCreateManyUsersInputEnvelope
    connect?: chatmessagesWhereUniqueInput | chatmessagesWhereUniqueInput[]
  }

  export type chatsCreateNestedManyWithoutUsersInput = {
    create?: XOR<chatsCreateWithoutUsersInput, chatsUncheckedCreateWithoutUsersInput> | chatsCreateWithoutUsersInput[] | chatsUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: chatsCreateOrConnectWithoutUsersInput | chatsCreateOrConnectWithoutUsersInput[]
    createMany?: chatsCreateManyUsersInputEnvelope
    connect?: chatsWhereUniqueInput | chatsWhereUniqueInput[]
  }

  export type rolesCreateNestedOneWithoutUsersInput = {
    create?: XOR<rolesCreateWithoutUsersInput, rolesUncheckedCreateWithoutUsersInput>
    connectOrCreate?: rolesCreateOrConnectWithoutUsersInput
    connect?: rolesWhereUniqueInput
  }

  export type chatgroupmembersUncheckedCreateNestedManyWithoutUsersInput = {
    create?: XOR<chatgroupmembersCreateWithoutUsersInput, chatgroupmembersUncheckedCreateWithoutUsersInput> | chatgroupmembersCreateWithoutUsersInput[] | chatgroupmembersUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: chatgroupmembersCreateOrConnectWithoutUsersInput | chatgroupmembersCreateOrConnectWithoutUsersInput[]
    createMany?: chatgroupmembersCreateManyUsersInputEnvelope
    connect?: chatgroupmembersWhereUniqueInput | chatgroupmembersWhereUniqueInput[]
  }

  export type chatgroupsUncheckedCreateNestedManyWithoutUsersInput = {
    create?: XOR<chatgroupsCreateWithoutUsersInput, chatgroupsUncheckedCreateWithoutUsersInput> | chatgroupsCreateWithoutUsersInput[] | chatgroupsUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: chatgroupsCreateOrConnectWithoutUsersInput | chatgroupsCreateOrConnectWithoutUsersInput[]
    createMany?: chatgroupsCreateManyUsersInputEnvelope
    connect?: chatgroupsWhereUniqueInput | chatgroupsWhereUniqueInput[]
  }

  export type chatmessagesUncheckedCreateNestedManyWithoutUsersInput = {
    create?: XOR<chatmessagesCreateWithoutUsersInput, chatmessagesUncheckedCreateWithoutUsersInput> | chatmessagesCreateWithoutUsersInput[] | chatmessagesUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: chatmessagesCreateOrConnectWithoutUsersInput | chatmessagesCreateOrConnectWithoutUsersInput[]
    createMany?: chatmessagesCreateManyUsersInputEnvelope
    connect?: chatmessagesWhereUniqueInput | chatmessagesWhereUniqueInput[]
  }

  export type chatsUncheckedCreateNestedManyWithoutUsersInput = {
    create?: XOR<chatsCreateWithoutUsersInput, chatsUncheckedCreateWithoutUsersInput> | chatsCreateWithoutUsersInput[] | chatsUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: chatsCreateOrConnectWithoutUsersInput | chatsCreateOrConnectWithoutUsersInput[]
    createMany?: chatsCreateManyUsersInputEnvelope
    connect?: chatsWhereUniqueInput | chatsWhereUniqueInput[]
  }

  export type chatgroupmembersUpdateManyWithoutUsersNestedInput = {
    create?: XOR<chatgroupmembersCreateWithoutUsersInput, chatgroupmembersUncheckedCreateWithoutUsersInput> | chatgroupmembersCreateWithoutUsersInput[] | chatgroupmembersUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: chatgroupmembersCreateOrConnectWithoutUsersInput | chatgroupmembersCreateOrConnectWithoutUsersInput[]
    upsert?: chatgroupmembersUpsertWithWhereUniqueWithoutUsersInput | chatgroupmembersUpsertWithWhereUniqueWithoutUsersInput[]
    createMany?: chatgroupmembersCreateManyUsersInputEnvelope
    set?: chatgroupmembersWhereUniqueInput | chatgroupmembersWhereUniqueInput[]
    disconnect?: chatgroupmembersWhereUniqueInput | chatgroupmembersWhereUniqueInput[]
    delete?: chatgroupmembersWhereUniqueInput | chatgroupmembersWhereUniqueInput[]
    connect?: chatgroupmembersWhereUniqueInput | chatgroupmembersWhereUniqueInput[]
    update?: chatgroupmembersUpdateWithWhereUniqueWithoutUsersInput | chatgroupmembersUpdateWithWhereUniqueWithoutUsersInput[]
    updateMany?: chatgroupmembersUpdateManyWithWhereWithoutUsersInput | chatgroupmembersUpdateManyWithWhereWithoutUsersInput[]
    deleteMany?: chatgroupmembersScalarWhereInput | chatgroupmembersScalarWhereInput[]
  }

  export type chatgroupsUpdateManyWithoutUsersNestedInput = {
    create?: XOR<chatgroupsCreateWithoutUsersInput, chatgroupsUncheckedCreateWithoutUsersInput> | chatgroupsCreateWithoutUsersInput[] | chatgroupsUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: chatgroupsCreateOrConnectWithoutUsersInput | chatgroupsCreateOrConnectWithoutUsersInput[]
    upsert?: chatgroupsUpsertWithWhereUniqueWithoutUsersInput | chatgroupsUpsertWithWhereUniqueWithoutUsersInput[]
    createMany?: chatgroupsCreateManyUsersInputEnvelope
    set?: chatgroupsWhereUniqueInput | chatgroupsWhereUniqueInput[]
    disconnect?: chatgroupsWhereUniqueInput | chatgroupsWhereUniqueInput[]
    delete?: chatgroupsWhereUniqueInput | chatgroupsWhereUniqueInput[]
    connect?: chatgroupsWhereUniqueInput | chatgroupsWhereUniqueInput[]
    update?: chatgroupsUpdateWithWhereUniqueWithoutUsersInput | chatgroupsUpdateWithWhereUniqueWithoutUsersInput[]
    updateMany?: chatgroupsUpdateManyWithWhereWithoutUsersInput | chatgroupsUpdateManyWithWhereWithoutUsersInput[]
    deleteMany?: chatgroupsScalarWhereInput | chatgroupsScalarWhereInput[]
  }

  export type chatmessagesUpdateManyWithoutUsersNestedInput = {
    create?: XOR<chatmessagesCreateWithoutUsersInput, chatmessagesUncheckedCreateWithoutUsersInput> | chatmessagesCreateWithoutUsersInput[] | chatmessagesUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: chatmessagesCreateOrConnectWithoutUsersInput | chatmessagesCreateOrConnectWithoutUsersInput[]
    upsert?: chatmessagesUpsertWithWhereUniqueWithoutUsersInput | chatmessagesUpsertWithWhereUniqueWithoutUsersInput[]
    createMany?: chatmessagesCreateManyUsersInputEnvelope
    set?: chatmessagesWhereUniqueInput | chatmessagesWhereUniqueInput[]
    disconnect?: chatmessagesWhereUniqueInput | chatmessagesWhereUniqueInput[]
    delete?: chatmessagesWhereUniqueInput | chatmessagesWhereUniqueInput[]
    connect?: chatmessagesWhereUniqueInput | chatmessagesWhereUniqueInput[]
    update?: chatmessagesUpdateWithWhereUniqueWithoutUsersInput | chatmessagesUpdateWithWhereUniqueWithoutUsersInput[]
    updateMany?: chatmessagesUpdateManyWithWhereWithoutUsersInput | chatmessagesUpdateManyWithWhereWithoutUsersInput[]
    deleteMany?: chatmessagesScalarWhereInput | chatmessagesScalarWhereInput[]
  }

  export type chatsUpdateManyWithoutUsersNestedInput = {
    create?: XOR<chatsCreateWithoutUsersInput, chatsUncheckedCreateWithoutUsersInput> | chatsCreateWithoutUsersInput[] | chatsUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: chatsCreateOrConnectWithoutUsersInput | chatsCreateOrConnectWithoutUsersInput[]
    upsert?: chatsUpsertWithWhereUniqueWithoutUsersInput | chatsUpsertWithWhereUniqueWithoutUsersInput[]
    createMany?: chatsCreateManyUsersInputEnvelope
    set?: chatsWhereUniqueInput | chatsWhereUniqueInput[]
    disconnect?: chatsWhereUniqueInput | chatsWhereUniqueInput[]
    delete?: chatsWhereUniqueInput | chatsWhereUniqueInput[]
    connect?: chatsWhereUniqueInput | chatsWhereUniqueInput[]
    update?: chatsUpdateWithWhereUniqueWithoutUsersInput | chatsUpdateWithWhereUniqueWithoutUsersInput[]
    updateMany?: chatsUpdateManyWithWhereWithoutUsersInput | chatsUpdateManyWithWhereWithoutUsersInput[]
    deleteMany?: chatsScalarWhereInput | chatsScalarWhereInput[]
  }

  export type rolesUpdateOneRequiredWithoutUsersNestedInput = {
    create?: XOR<rolesCreateWithoutUsersInput, rolesUncheckedCreateWithoutUsersInput>
    connectOrCreate?: rolesCreateOrConnectWithoutUsersInput
    upsert?: rolesUpsertWithoutUsersInput
    connect?: rolesWhereUniqueInput
    update?: XOR<XOR<rolesUpdateToOneWithWhereWithoutUsersInput, rolesUpdateWithoutUsersInput>, rolesUncheckedUpdateWithoutUsersInput>
  }

  export type chatgroupmembersUncheckedUpdateManyWithoutUsersNestedInput = {
    create?: XOR<chatgroupmembersCreateWithoutUsersInput, chatgroupmembersUncheckedCreateWithoutUsersInput> | chatgroupmembersCreateWithoutUsersInput[] | chatgroupmembersUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: chatgroupmembersCreateOrConnectWithoutUsersInput | chatgroupmembersCreateOrConnectWithoutUsersInput[]
    upsert?: chatgroupmembersUpsertWithWhereUniqueWithoutUsersInput | chatgroupmembersUpsertWithWhereUniqueWithoutUsersInput[]
    createMany?: chatgroupmembersCreateManyUsersInputEnvelope
    set?: chatgroupmembersWhereUniqueInput | chatgroupmembersWhereUniqueInput[]
    disconnect?: chatgroupmembersWhereUniqueInput | chatgroupmembersWhereUniqueInput[]
    delete?: chatgroupmembersWhereUniqueInput | chatgroupmembersWhereUniqueInput[]
    connect?: chatgroupmembersWhereUniqueInput | chatgroupmembersWhereUniqueInput[]
    update?: chatgroupmembersUpdateWithWhereUniqueWithoutUsersInput | chatgroupmembersUpdateWithWhereUniqueWithoutUsersInput[]
    updateMany?: chatgroupmembersUpdateManyWithWhereWithoutUsersInput | chatgroupmembersUpdateManyWithWhereWithoutUsersInput[]
    deleteMany?: chatgroupmembersScalarWhereInput | chatgroupmembersScalarWhereInput[]
  }

  export type chatgroupsUncheckedUpdateManyWithoutUsersNestedInput = {
    create?: XOR<chatgroupsCreateWithoutUsersInput, chatgroupsUncheckedCreateWithoutUsersInput> | chatgroupsCreateWithoutUsersInput[] | chatgroupsUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: chatgroupsCreateOrConnectWithoutUsersInput | chatgroupsCreateOrConnectWithoutUsersInput[]
    upsert?: chatgroupsUpsertWithWhereUniqueWithoutUsersInput | chatgroupsUpsertWithWhereUniqueWithoutUsersInput[]
    createMany?: chatgroupsCreateManyUsersInputEnvelope
    set?: chatgroupsWhereUniqueInput | chatgroupsWhereUniqueInput[]
    disconnect?: chatgroupsWhereUniqueInput | chatgroupsWhereUniqueInput[]
    delete?: chatgroupsWhereUniqueInput | chatgroupsWhereUniqueInput[]
    connect?: chatgroupsWhereUniqueInput | chatgroupsWhereUniqueInput[]
    update?: chatgroupsUpdateWithWhereUniqueWithoutUsersInput | chatgroupsUpdateWithWhereUniqueWithoutUsersInput[]
    updateMany?: chatgroupsUpdateManyWithWhereWithoutUsersInput | chatgroupsUpdateManyWithWhereWithoutUsersInput[]
    deleteMany?: chatgroupsScalarWhereInput | chatgroupsScalarWhereInput[]
  }

  export type chatmessagesUncheckedUpdateManyWithoutUsersNestedInput = {
    create?: XOR<chatmessagesCreateWithoutUsersInput, chatmessagesUncheckedCreateWithoutUsersInput> | chatmessagesCreateWithoutUsersInput[] | chatmessagesUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: chatmessagesCreateOrConnectWithoutUsersInput | chatmessagesCreateOrConnectWithoutUsersInput[]
    upsert?: chatmessagesUpsertWithWhereUniqueWithoutUsersInput | chatmessagesUpsertWithWhereUniqueWithoutUsersInput[]
    createMany?: chatmessagesCreateManyUsersInputEnvelope
    set?: chatmessagesWhereUniqueInput | chatmessagesWhereUniqueInput[]
    disconnect?: chatmessagesWhereUniqueInput | chatmessagesWhereUniqueInput[]
    delete?: chatmessagesWhereUniqueInput | chatmessagesWhereUniqueInput[]
    connect?: chatmessagesWhereUniqueInput | chatmessagesWhereUniqueInput[]
    update?: chatmessagesUpdateWithWhereUniqueWithoutUsersInput | chatmessagesUpdateWithWhereUniqueWithoutUsersInput[]
    updateMany?: chatmessagesUpdateManyWithWhereWithoutUsersInput | chatmessagesUpdateManyWithWhereWithoutUsersInput[]
    deleteMany?: chatmessagesScalarWhereInput | chatmessagesScalarWhereInput[]
  }

  export type chatsUncheckedUpdateManyWithoutUsersNestedInput = {
    create?: XOR<chatsCreateWithoutUsersInput, chatsUncheckedCreateWithoutUsersInput> | chatsCreateWithoutUsersInput[] | chatsUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: chatsCreateOrConnectWithoutUsersInput | chatsCreateOrConnectWithoutUsersInput[]
    upsert?: chatsUpsertWithWhereUniqueWithoutUsersInput | chatsUpsertWithWhereUniqueWithoutUsersInput[]
    createMany?: chatsCreateManyUsersInputEnvelope
    set?: chatsWhereUniqueInput | chatsWhereUniqueInput[]
    disconnect?: chatsWhereUniqueInput | chatsWhereUniqueInput[]
    delete?: chatsWhereUniqueInput | chatsWhereUniqueInput[]
    connect?: chatsWhereUniqueInput | chatsWhereUniqueInput[]
    update?: chatsUpdateWithWhereUniqueWithoutUsersInput | chatsUpdateWithWhereUniqueWithoutUsersInput[]
    updateMany?: chatsUpdateManyWithWhereWithoutUsersInput | chatsUpdateManyWithWhereWithoutUsersInput[]
    deleteMany?: chatsScalarWhereInput | chatsScalarWhereInput[]
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedBoolNullableFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel> | null
    not?: NestedBoolNullableFilter<$PrismaModel> | boolean | null
  }

  export type NestedBoolNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel> | null
    not?: NestedBoolNullableWithAggregatesFilter<$PrismaModel> | boolean | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedBoolNullableFilter<$PrismaModel>
    _max?: NestedBoolNullableFilter<$PrismaModel>
  }

  export type usersCreateWithoutChatgroupmembersInput = {
    email: string
    fullName?: string | null
    avatar?: string | null
    password?: string | null
    facebookId?: string | null
    googleId?: string | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    chatgroups?: chatgroupsCreateNestedManyWithoutUsersInput
    chatmessages?: chatmessagesCreateNestedManyWithoutUsersInput
    chats?: chatsCreateNestedManyWithoutUsersInput
    roles?: rolesCreateNestedOneWithoutUsersInput
  }

  export type usersUncheckedCreateWithoutChatgroupmembersInput = {
    id?: number
    email: string
    fullName?: string | null
    avatar?: string | null
    password?: string | null
    facebookId?: string | null
    googleId?: string | null
    roleId?: number
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    chatgroups?: chatgroupsUncheckedCreateNestedManyWithoutUsersInput
    chatmessages?: chatmessagesUncheckedCreateNestedManyWithoutUsersInput
    chats?: chatsUncheckedCreateNestedManyWithoutUsersInput
  }

  export type usersCreateOrConnectWithoutChatgroupmembersInput = {
    where: usersWhereUniqueInput
    create: XOR<usersCreateWithoutChatgroupmembersInput, usersUncheckedCreateWithoutChatgroupmembersInput>
  }

  export type chatgroupsCreateWithoutChatgroupmembersInput = {
    keyForChatOne?: string | null
    name?: string | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    users?: usersCreateNestedOneWithoutChatgroupsInput
    chatmessages?: chatmessagesCreateNestedManyWithoutChatgroupsInput
  }

  export type chatgroupsUncheckedCreateWithoutChatgroupmembersInput = {
    id?: number
    keyForChatOne?: string | null
    name?: string | null
    ownerId?: number | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    chatmessages?: chatmessagesUncheckedCreateNestedManyWithoutChatgroupsInput
  }

  export type chatgroupsCreateOrConnectWithoutChatgroupmembersInput = {
    where: chatgroupsWhereUniqueInput
    create: XOR<chatgroupsCreateWithoutChatgroupmembersInput, chatgroupsUncheckedCreateWithoutChatgroupmembersInput>
  }

  export type usersUpsertWithoutChatgroupmembersInput = {
    update: XOR<usersUpdateWithoutChatgroupmembersInput, usersUncheckedUpdateWithoutChatgroupmembersInput>
    create: XOR<usersCreateWithoutChatgroupmembersInput, usersUncheckedCreateWithoutChatgroupmembersInput>
    where?: usersWhereInput
  }

  export type usersUpdateToOneWithWhereWithoutChatgroupmembersInput = {
    where?: usersWhereInput
    data: XOR<usersUpdateWithoutChatgroupmembersInput, usersUncheckedUpdateWithoutChatgroupmembersInput>
  }

  export type usersUpdateWithoutChatgroupmembersInput = {
    email?: StringFieldUpdateOperationsInput | string
    fullName?: NullableStringFieldUpdateOperationsInput | string | null
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    password?: NullableStringFieldUpdateOperationsInput | string | null
    facebookId?: NullableStringFieldUpdateOperationsInput | string | null
    googleId?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    chatgroups?: chatgroupsUpdateManyWithoutUsersNestedInput
    chatmessages?: chatmessagesUpdateManyWithoutUsersNestedInput
    chats?: chatsUpdateManyWithoutUsersNestedInput
    roles?: rolesUpdateOneRequiredWithoutUsersNestedInput
  }

  export type usersUncheckedUpdateWithoutChatgroupmembersInput = {
    id?: IntFieldUpdateOperationsInput | number
    email?: StringFieldUpdateOperationsInput | string
    fullName?: NullableStringFieldUpdateOperationsInput | string | null
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    password?: NullableStringFieldUpdateOperationsInput | string | null
    facebookId?: NullableStringFieldUpdateOperationsInput | string | null
    googleId?: NullableStringFieldUpdateOperationsInput | string | null
    roleId?: IntFieldUpdateOperationsInput | number
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    chatgroups?: chatgroupsUncheckedUpdateManyWithoutUsersNestedInput
    chatmessages?: chatmessagesUncheckedUpdateManyWithoutUsersNestedInput
    chats?: chatsUncheckedUpdateManyWithoutUsersNestedInput
  }

  export type chatgroupsUpsertWithoutChatgroupmembersInput = {
    update: XOR<chatgroupsUpdateWithoutChatgroupmembersInput, chatgroupsUncheckedUpdateWithoutChatgroupmembersInput>
    create: XOR<chatgroupsCreateWithoutChatgroupmembersInput, chatgroupsUncheckedCreateWithoutChatgroupmembersInput>
    where?: chatgroupsWhereInput
  }

  export type chatgroupsUpdateToOneWithWhereWithoutChatgroupmembersInput = {
    where?: chatgroupsWhereInput
    data: XOR<chatgroupsUpdateWithoutChatgroupmembersInput, chatgroupsUncheckedUpdateWithoutChatgroupmembersInput>
  }

  export type chatgroupsUpdateWithoutChatgroupmembersInput = {
    keyForChatOne?: NullableStringFieldUpdateOperationsInput | string | null
    name?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    users?: usersUpdateOneWithoutChatgroupsNestedInput
    chatmessages?: chatmessagesUpdateManyWithoutChatgroupsNestedInput
  }

  export type chatgroupsUncheckedUpdateWithoutChatgroupmembersInput = {
    id?: IntFieldUpdateOperationsInput | number
    keyForChatOne?: NullableStringFieldUpdateOperationsInput | string | null
    name?: NullableStringFieldUpdateOperationsInput | string | null
    ownerId?: NullableIntFieldUpdateOperationsInput | number | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    chatmessages?: chatmessagesUncheckedUpdateManyWithoutChatgroupsNestedInput
  }

  export type chatgroupmembersCreateWithoutChatgroupsInput = {
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    users?: usersCreateNestedOneWithoutChatgroupmembersInput
  }

  export type chatgroupmembersUncheckedCreateWithoutChatgroupsInput = {
    id?: number
    userId?: number | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type chatgroupmembersCreateOrConnectWithoutChatgroupsInput = {
    where: chatgroupmembersWhereUniqueInput
    create: XOR<chatgroupmembersCreateWithoutChatgroupsInput, chatgroupmembersUncheckedCreateWithoutChatgroupsInput>
  }

  export type chatgroupmembersCreateManyChatgroupsInputEnvelope = {
    data: chatgroupmembersCreateManyChatgroupsInput | chatgroupmembersCreateManyChatgroupsInput[]
    skipDuplicates?: boolean
  }

  export type usersCreateWithoutChatgroupsInput = {
    email: string
    fullName?: string | null
    avatar?: string | null
    password?: string | null
    facebookId?: string | null
    googleId?: string | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    chatgroupmembers?: chatgroupmembersCreateNestedManyWithoutUsersInput
    chatmessages?: chatmessagesCreateNestedManyWithoutUsersInput
    chats?: chatsCreateNestedManyWithoutUsersInput
    roles?: rolesCreateNestedOneWithoutUsersInput
  }

  export type usersUncheckedCreateWithoutChatgroupsInput = {
    id?: number
    email: string
    fullName?: string | null
    avatar?: string | null
    password?: string | null
    facebookId?: string | null
    googleId?: string | null
    roleId?: number
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    chatgroupmembers?: chatgroupmembersUncheckedCreateNestedManyWithoutUsersInput
    chatmessages?: chatmessagesUncheckedCreateNestedManyWithoutUsersInput
    chats?: chatsUncheckedCreateNestedManyWithoutUsersInput
  }

  export type usersCreateOrConnectWithoutChatgroupsInput = {
    where: usersWhereUniqueInput
    create: XOR<usersCreateWithoutChatgroupsInput, usersUncheckedCreateWithoutChatgroupsInput>
  }

  export type chatmessagesCreateWithoutChatgroupsInput = {
    messageText?: string | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    users: usersCreateNestedOneWithoutChatmessagesInput
  }

  export type chatmessagesUncheckedCreateWithoutChatgroupsInput = {
    id?: number
    userIdSender: number
    messageText?: string | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type chatmessagesCreateOrConnectWithoutChatgroupsInput = {
    where: chatmessagesWhereUniqueInput
    create: XOR<chatmessagesCreateWithoutChatgroupsInput, chatmessagesUncheckedCreateWithoutChatgroupsInput>
  }

  export type chatmessagesCreateManyChatgroupsInputEnvelope = {
    data: chatmessagesCreateManyChatgroupsInput | chatmessagesCreateManyChatgroupsInput[]
    skipDuplicates?: boolean
  }

  export type chatgroupmembersUpsertWithWhereUniqueWithoutChatgroupsInput = {
    where: chatgroupmembersWhereUniqueInput
    update: XOR<chatgroupmembersUpdateWithoutChatgroupsInput, chatgroupmembersUncheckedUpdateWithoutChatgroupsInput>
    create: XOR<chatgroupmembersCreateWithoutChatgroupsInput, chatgroupmembersUncheckedCreateWithoutChatgroupsInput>
  }

  export type chatgroupmembersUpdateWithWhereUniqueWithoutChatgroupsInput = {
    where: chatgroupmembersWhereUniqueInput
    data: XOR<chatgroupmembersUpdateWithoutChatgroupsInput, chatgroupmembersUncheckedUpdateWithoutChatgroupsInput>
  }

  export type chatgroupmembersUpdateManyWithWhereWithoutChatgroupsInput = {
    where: chatgroupmembersScalarWhereInput
    data: XOR<chatgroupmembersUpdateManyMutationInput, chatgroupmembersUncheckedUpdateManyWithoutChatgroupsInput>
  }

  export type chatgroupmembersScalarWhereInput = {
    AND?: chatgroupmembersScalarWhereInput | chatgroupmembersScalarWhereInput[]
    OR?: chatgroupmembersScalarWhereInput[]
    NOT?: chatgroupmembersScalarWhereInput | chatgroupmembersScalarWhereInput[]
    id?: IntFilter<"chatgroupmembers"> | number
    userId?: IntNullableFilter<"chatgroupmembers"> | number | null
    chatGroupId?: IntNullableFilter<"chatgroupmembers"> | number | null
    deletedBy?: IntFilter<"chatgroupmembers"> | number
    isDeleted?: BoolFilter<"chatgroupmembers"> | boolean
    deletedAt?: DateTimeNullableFilter<"chatgroupmembers"> | Date | string | null
    createdAt?: DateTimeFilter<"chatgroupmembers"> | Date | string
    updatedAt?: DateTimeFilter<"chatgroupmembers"> | Date | string
  }

  export type usersUpsertWithoutChatgroupsInput = {
    update: XOR<usersUpdateWithoutChatgroupsInput, usersUncheckedUpdateWithoutChatgroupsInput>
    create: XOR<usersCreateWithoutChatgroupsInput, usersUncheckedCreateWithoutChatgroupsInput>
    where?: usersWhereInput
  }

  export type usersUpdateToOneWithWhereWithoutChatgroupsInput = {
    where?: usersWhereInput
    data: XOR<usersUpdateWithoutChatgroupsInput, usersUncheckedUpdateWithoutChatgroupsInput>
  }

  export type usersUpdateWithoutChatgroupsInput = {
    email?: StringFieldUpdateOperationsInput | string
    fullName?: NullableStringFieldUpdateOperationsInput | string | null
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    password?: NullableStringFieldUpdateOperationsInput | string | null
    facebookId?: NullableStringFieldUpdateOperationsInput | string | null
    googleId?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    chatgroupmembers?: chatgroupmembersUpdateManyWithoutUsersNestedInput
    chatmessages?: chatmessagesUpdateManyWithoutUsersNestedInput
    chats?: chatsUpdateManyWithoutUsersNestedInput
    roles?: rolesUpdateOneRequiredWithoutUsersNestedInput
  }

  export type usersUncheckedUpdateWithoutChatgroupsInput = {
    id?: IntFieldUpdateOperationsInput | number
    email?: StringFieldUpdateOperationsInput | string
    fullName?: NullableStringFieldUpdateOperationsInput | string | null
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    password?: NullableStringFieldUpdateOperationsInput | string | null
    facebookId?: NullableStringFieldUpdateOperationsInput | string | null
    googleId?: NullableStringFieldUpdateOperationsInput | string | null
    roleId?: IntFieldUpdateOperationsInput | number
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    chatgroupmembers?: chatgroupmembersUncheckedUpdateManyWithoutUsersNestedInput
    chatmessages?: chatmessagesUncheckedUpdateManyWithoutUsersNestedInput
    chats?: chatsUncheckedUpdateManyWithoutUsersNestedInput
  }

  export type chatmessagesUpsertWithWhereUniqueWithoutChatgroupsInput = {
    where: chatmessagesWhereUniqueInput
    update: XOR<chatmessagesUpdateWithoutChatgroupsInput, chatmessagesUncheckedUpdateWithoutChatgroupsInput>
    create: XOR<chatmessagesCreateWithoutChatgroupsInput, chatmessagesUncheckedCreateWithoutChatgroupsInput>
  }

  export type chatmessagesUpdateWithWhereUniqueWithoutChatgroupsInput = {
    where: chatmessagesWhereUniqueInput
    data: XOR<chatmessagesUpdateWithoutChatgroupsInput, chatmessagesUncheckedUpdateWithoutChatgroupsInput>
  }

  export type chatmessagesUpdateManyWithWhereWithoutChatgroupsInput = {
    where: chatmessagesScalarWhereInput
    data: XOR<chatmessagesUpdateManyMutationInput, chatmessagesUncheckedUpdateManyWithoutChatgroupsInput>
  }

  export type chatmessagesScalarWhereInput = {
    AND?: chatmessagesScalarWhereInput | chatmessagesScalarWhereInput[]
    OR?: chatmessagesScalarWhereInput[]
    NOT?: chatmessagesScalarWhereInput | chatmessagesScalarWhereInput[]
    id?: IntFilter<"chatmessages"> | number
    chatGroupId?: IntFilter<"chatmessages"> | number
    userIdSender?: IntFilter<"chatmessages"> | number
    messageText?: StringNullableFilter<"chatmessages"> | string | null
    deletedBy?: IntFilter<"chatmessages"> | number
    isDeleted?: BoolFilter<"chatmessages"> | boolean
    deletedAt?: DateTimeNullableFilter<"chatmessages"> | Date | string | null
    createdAt?: DateTimeFilter<"chatmessages"> | Date | string
    updatedAt?: DateTimeFilter<"chatmessages"> | Date | string
  }

  export type chatgroupsCreateWithoutChatmessagesInput = {
    keyForChatOne?: string | null
    name?: string | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    chatgroupmembers?: chatgroupmembersCreateNestedManyWithoutChatgroupsInput
    users?: usersCreateNestedOneWithoutChatgroupsInput
  }

  export type chatgroupsUncheckedCreateWithoutChatmessagesInput = {
    id?: number
    keyForChatOne?: string | null
    name?: string | null
    ownerId?: number | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    chatgroupmembers?: chatgroupmembersUncheckedCreateNestedManyWithoutChatgroupsInput
  }

  export type chatgroupsCreateOrConnectWithoutChatmessagesInput = {
    where: chatgroupsWhereUniqueInput
    create: XOR<chatgroupsCreateWithoutChatmessagesInput, chatgroupsUncheckedCreateWithoutChatmessagesInput>
  }

  export type usersCreateWithoutChatmessagesInput = {
    email: string
    fullName?: string | null
    avatar?: string | null
    password?: string | null
    facebookId?: string | null
    googleId?: string | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    chatgroupmembers?: chatgroupmembersCreateNestedManyWithoutUsersInput
    chatgroups?: chatgroupsCreateNestedManyWithoutUsersInput
    chats?: chatsCreateNestedManyWithoutUsersInput
    roles?: rolesCreateNestedOneWithoutUsersInput
  }

  export type usersUncheckedCreateWithoutChatmessagesInput = {
    id?: number
    email: string
    fullName?: string | null
    avatar?: string | null
    password?: string | null
    facebookId?: string | null
    googleId?: string | null
    roleId?: number
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    chatgroupmembers?: chatgroupmembersUncheckedCreateNestedManyWithoutUsersInput
    chatgroups?: chatgroupsUncheckedCreateNestedManyWithoutUsersInput
    chats?: chatsUncheckedCreateNestedManyWithoutUsersInput
  }

  export type usersCreateOrConnectWithoutChatmessagesInput = {
    where: usersWhereUniqueInput
    create: XOR<usersCreateWithoutChatmessagesInput, usersUncheckedCreateWithoutChatmessagesInput>
  }

  export type chatgroupsUpsertWithoutChatmessagesInput = {
    update: XOR<chatgroupsUpdateWithoutChatmessagesInput, chatgroupsUncheckedUpdateWithoutChatmessagesInput>
    create: XOR<chatgroupsCreateWithoutChatmessagesInput, chatgroupsUncheckedCreateWithoutChatmessagesInput>
    where?: chatgroupsWhereInput
  }

  export type chatgroupsUpdateToOneWithWhereWithoutChatmessagesInput = {
    where?: chatgroupsWhereInput
    data: XOR<chatgroupsUpdateWithoutChatmessagesInput, chatgroupsUncheckedUpdateWithoutChatmessagesInput>
  }

  export type chatgroupsUpdateWithoutChatmessagesInput = {
    keyForChatOne?: NullableStringFieldUpdateOperationsInput | string | null
    name?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    chatgroupmembers?: chatgroupmembersUpdateManyWithoutChatgroupsNestedInput
    users?: usersUpdateOneWithoutChatgroupsNestedInput
  }

  export type chatgroupsUncheckedUpdateWithoutChatmessagesInput = {
    id?: IntFieldUpdateOperationsInput | number
    keyForChatOne?: NullableStringFieldUpdateOperationsInput | string | null
    name?: NullableStringFieldUpdateOperationsInput | string | null
    ownerId?: NullableIntFieldUpdateOperationsInput | number | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    chatgroupmembers?: chatgroupmembersUncheckedUpdateManyWithoutChatgroupsNestedInput
  }

  export type usersUpsertWithoutChatmessagesInput = {
    update: XOR<usersUpdateWithoutChatmessagesInput, usersUncheckedUpdateWithoutChatmessagesInput>
    create: XOR<usersCreateWithoutChatmessagesInput, usersUncheckedCreateWithoutChatmessagesInput>
    where?: usersWhereInput
  }

  export type usersUpdateToOneWithWhereWithoutChatmessagesInput = {
    where?: usersWhereInput
    data: XOR<usersUpdateWithoutChatmessagesInput, usersUncheckedUpdateWithoutChatmessagesInput>
  }

  export type usersUpdateWithoutChatmessagesInput = {
    email?: StringFieldUpdateOperationsInput | string
    fullName?: NullableStringFieldUpdateOperationsInput | string | null
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    password?: NullableStringFieldUpdateOperationsInput | string | null
    facebookId?: NullableStringFieldUpdateOperationsInput | string | null
    googleId?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    chatgroupmembers?: chatgroupmembersUpdateManyWithoutUsersNestedInput
    chatgroups?: chatgroupsUpdateManyWithoutUsersNestedInput
    chats?: chatsUpdateManyWithoutUsersNestedInput
    roles?: rolesUpdateOneRequiredWithoutUsersNestedInput
  }

  export type usersUncheckedUpdateWithoutChatmessagesInput = {
    id?: IntFieldUpdateOperationsInput | number
    email?: StringFieldUpdateOperationsInput | string
    fullName?: NullableStringFieldUpdateOperationsInput | string | null
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    password?: NullableStringFieldUpdateOperationsInput | string | null
    facebookId?: NullableStringFieldUpdateOperationsInput | string | null
    googleId?: NullableStringFieldUpdateOperationsInput | string | null
    roleId?: IntFieldUpdateOperationsInput | number
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    chatgroupmembers?: chatgroupmembersUncheckedUpdateManyWithoutUsersNestedInput
    chatgroups?: chatgroupsUncheckedUpdateManyWithoutUsersNestedInput
    chats?: chatsUncheckedUpdateManyWithoutUsersNestedInput
  }

  export type usersCreateWithoutChatsInput = {
    email: string
    fullName?: string | null
    avatar?: string | null
    password?: string | null
    facebookId?: string | null
    googleId?: string | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    chatgroupmembers?: chatgroupmembersCreateNestedManyWithoutUsersInput
    chatgroups?: chatgroupsCreateNestedManyWithoutUsersInput
    chatmessages?: chatmessagesCreateNestedManyWithoutUsersInput
    roles?: rolesCreateNestedOneWithoutUsersInput
  }

  export type usersUncheckedCreateWithoutChatsInput = {
    id?: number
    email: string
    fullName?: string | null
    avatar?: string | null
    password?: string | null
    facebookId?: string | null
    googleId?: string | null
    roleId?: number
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    chatgroupmembers?: chatgroupmembersUncheckedCreateNestedManyWithoutUsersInput
    chatgroups?: chatgroupsUncheckedCreateNestedManyWithoutUsersInput
    chatmessages?: chatmessagesUncheckedCreateNestedManyWithoutUsersInput
  }

  export type usersCreateOrConnectWithoutChatsInput = {
    where: usersWhereUniqueInput
    create: XOR<usersCreateWithoutChatsInput, usersUncheckedCreateWithoutChatsInput>
  }

  export type usersUpsertWithoutChatsInput = {
    update: XOR<usersUpdateWithoutChatsInput, usersUncheckedUpdateWithoutChatsInput>
    create: XOR<usersCreateWithoutChatsInput, usersUncheckedCreateWithoutChatsInput>
    where?: usersWhereInput
  }

  export type usersUpdateToOneWithWhereWithoutChatsInput = {
    where?: usersWhereInput
    data: XOR<usersUpdateWithoutChatsInput, usersUncheckedUpdateWithoutChatsInput>
  }

  export type usersUpdateWithoutChatsInput = {
    email?: StringFieldUpdateOperationsInput | string
    fullName?: NullableStringFieldUpdateOperationsInput | string | null
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    password?: NullableStringFieldUpdateOperationsInput | string | null
    facebookId?: NullableStringFieldUpdateOperationsInput | string | null
    googleId?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    chatgroupmembers?: chatgroupmembersUpdateManyWithoutUsersNestedInput
    chatgroups?: chatgroupsUpdateManyWithoutUsersNestedInput
    chatmessages?: chatmessagesUpdateManyWithoutUsersNestedInput
    roles?: rolesUpdateOneRequiredWithoutUsersNestedInput
  }

  export type usersUncheckedUpdateWithoutChatsInput = {
    id?: IntFieldUpdateOperationsInput | number
    email?: StringFieldUpdateOperationsInput | string
    fullName?: NullableStringFieldUpdateOperationsInput | string | null
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    password?: NullableStringFieldUpdateOperationsInput | string | null
    facebookId?: NullableStringFieldUpdateOperationsInput | string | null
    googleId?: NullableStringFieldUpdateOperationsInput | string | null
    roleId?: IntFieldUpdateOperationsInput | number
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    chatgroupmembers?: chatgroupmembersUncheckedUpdateManyWithoutUsersNestedInput
    chatgroups?: chatgroupsUncheckedUpdateManyWithoutUsersNestedInput
    chatmessages?: chatmessagesUncheckedUpdateManyWithoutUsersNestedInput
  }

  export type rolepermissionCreateWithoutPermissionsInput = {
    isActive?: boolean | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    roles: rolesCreateNestedOneWithoutRolepermissionInput
  }

  export type rolepermissionUncheckedCreateWithoutPermissionsInput = {
    id?: number
    roleId: number
    isActive?: boolean | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type rolepermissionCreateOrConnectWithoutPermissionsInput = {
    where: rolepermissionWhereUniqueInput
    create: XOR<rolepermissionCreateWithoutPermissionsInput, rolepermissionUncheckedCreateWithoutPermissionsInput>
  }

  export type rolepermissionCreateManyPermissionsInputEnvelope = {
    data: rolepermissionCreateManyPermissionsInput | rolepermissionCreateManyPermissionsInput[]
    skipDuplicates?: boolean
  }

  export type rolepermissionUpsertWithWhereUniqueWithoutPermissionsInput = {
    where: rolepermissionWhereUniqueInput
    update: XOR<rolepermissionUpdateWithoutPermissionsInput, rolepermissionUncheckedUpdateWithoutPermissionsInput>
    create: XOR<rolepermissionCreateWithoutPermissionsInput, rolepermissionUncheckedCreateWithoutPermissionsInput>
  }

  export type rolepermissionUpdateWithWhereUniqueWithoutPermissionsInput = {
    where: rolepermissionWhereUniqueInput
    data: XOR<rolepermissionUpdateWithoutPermissionsInput, rolepermissionUncheckedUpdateWithoutPermissionsInput>
  }

  export type rolepermissionUpdateManyWithWhereWithoutPermissionsInput = {
    where: rolepermissionScalarWhereInput
    data: XOR<rolepermissionUpdateManyMutationInput, rolepermissionUncheckedUpdateManyWithoutPermissionsInput>
  }

  export type rolepermissionScalarWhereInput = {
    AND?: rolepermissionScalarWhereInput | rolepermissionScalarWhereInput[]
    OR?: rolepermissionScalarWhereInput[]
    NOT?: rolepermissionScalarWhereInput | rolepermissionScalarWhereInput[]
    id?: IntFilter<"rolepermission"> | number
    roleId?: IntFilter<"rolepermission"> | number
    permissionId?: IntFilter<"rolepermission"> | number
    isActive?: BoolNullableFilter<"rolepermission"> | boolean | null
    deletedBy?: IntFilter<"rolepermission"> | number
    isDeleted?: BoolFilter<"rolepermission"> | boolean
    deletedAt?: DateTimeNullableFilter<"rolepermission"> | Date | string | null
    createdAt?: DateTimeFilter<"rolepermission"> | Date | string
    updatedAt?: DateTimeFilter<"rolepermission"> | Date | string
  }

  export type rolesCreateWithoutRolepermissionInput = {
    name?: string | null
    description?: string | null
    isActive?: boolean | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    users?: usersCreateNestedManyWithoutRolesInput
  }

  export type rolesUncheckedCreateWithoutRolepermissionInput = {
    id?: number
    name?: string | null
    description?: string | null
    isActive?: boolean | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    users?: usersUncheckedCreateNestedManyWithoutRolesInput
  }

  export type rolesCreateOrConnectWithoutRolepermissionInput = {
    where: rolesWhereUniqueInput
    create: XOR<rolesCreateWithoutRolepermissionInput, rolesUncheckedCreateWithoutRolepermissionInput>
  }

  export type permissionsCreateWithoutRolepermissionInput = {
    name: string
    endpoint: string
    method: string
    module: string
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type permissionsUncheckedCreateWithoutRolepermissionInput = {
    id?: number
    name: string
    endpoint: string
    method: string
    module: string
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type permissionsCreateOrConnectWithoutRolepermissionInput = {
    where: permissionsWhereUniqueInput
    create: XOR<permissionsCreateWithoutRolepermissionInput, permissionsUncheckedCreateWithoutRolepermissionInput>
  }

  export type rolesUpsertWithoutRolepermissionInput = {
    update: XOR<rolesUpdateWithoutRolepermissionInput, rolesUncheckedUpdateWithoutRolepermissionInput>
    create: XOR<rolesCreateWithoutRolepermissionInput, rolesUncheckedCreateWithoutRolepermissionInput>
    where?: rolesWhereInput
  }

  export type rolesUpdateToOneWithWhereWithoutRolepermissionInput = {
    where?: rolesWhereInput
    data: XOR<rolesUpdateWithoutRolepermissionInput, rolesUncheckedUpdateWithoutRolepermissionInput>
  }

  export type rolesUpdateWithoutRolepermissionInput = {
    name?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: NullableBoolFieldUpdateOperationsInput | boolean | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    users?: usersUpdateManyWithoutRolesNestedInput
  }

  export type rolesUncheckedUpdateWithoutRolepermissionInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: NullableBoolFieldUpdateOperationsInput | boolean | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    users?: usersUncheckedUpdateManyWithoutRolesNestedInput
  }

  export type permissionsUpsertWithoutRolepermissionInput = {
    update: XOR<permissionsUpdateWithoutRolepermissionInput, permissionsUncheckedUpdateWithoutRolepermissionInput>
    create: XOR<permissionsCreateWithoutRolepermissionInput, permissionsUncheckedCreateWithoutRolepermissionInput>
    where?: permissionsWhereInput
  }

  export type permissionsUpdateToOneWithWhereWithoutRolepermissionInput = {
    where?: permissionsWhereInput
    data: XOR<permissionsUpdateWithoutRolepermissionInput, permissionsUncheckedUpdateWithoutRolepermissionInput>
  }

  export type permissionsUpdateWithoutRolepermissionInput = {
    name?: StringFieldUpdateOperationsInput | string
    endpoint?: StringFieldUpdateOperationsInput | string
    method?: StringFieldUpdateOperationsInput | string
    module?: StringFieldUpdateOperationsInput | string
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type permissionsUncheckedUpdateWithoutRolepermissionInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    endpoint?: StringFieldUpdateOperationsInput | string
    method?: StringFieldUpdateOperationsInput | string
    module?: StringFieldUpdateOperationsInput | string
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type rolepermissionCreateWithoutRolesInput = {
    isActive?: boolean | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    permissions: permissionsCreateNestedOneWithoutRolepermissionInput
  }

  export type rolepermissionUncheckedCreateWithoutRolesInput = {
    id?: number
    permissionId: number
    isActive?: boolean | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type rolepermissionCreateOrConnectWithoutRolesInput = {
    where: rolepermissionWhereUniqueInput
    create: XOR<rolepermissionCreateWithoutRolesInput, rolepermissionUncheckedCreateWithoutRolesInput>
  }

  export type rolepermissionCreateManyRolesInputEnvelope = {
    data: rolepermissionCreateManyRolesInput | rolepermissionCreateManyRolesInput[]
    skipDuplicates?: boolean
  }

  export type usersCreateWithoutRolesInput = {
    email: string
    fullName?: string | null
    avatar?: string | null
    password?: string | null
    facebookId?: string | null
    googleId?: string | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    chatgroupmembers?: chatgroupmembersCreateNestedManyWithoutUsersInput
    chatgroups?: chatgroupsCreateNestedManyWithoutUsersInput
    chatmessages?: chatmessagesCreateNestedManyWithoutUsersInput
    chats?: chatsCreateNestedManyWithoutUsersInput
  }

  export type usersUncheckedCreateWithoutRolesInput = {
    id?: number
    email: string
    fullName?: string | null
    avatar?: string | null
    password?: string | null
    facebookId?: string | null
    googleId?: string | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    chatgroupmembers?: chatgroupmembersUncheckedCreateNestedManyWithoutUsersInput
    chatgroups?: chatgroupsUncheckedCreateNestedManyWithoutUsersInput
    chatmessages?: chatmessagesUncheckedCreateNestedManyWithoutUsersInput
    chats?: chatsUncheckedCreateNestedManyWithoutUsersInput
  }

  export type usersCreateOrConnectWithoutRolesInput = {
    where: usersWhereUniqueInput
    create: XOR<usersCreateWithoutRolesInput, usersUncheckedCreateWithoutRolesInput>
  }

  export type usersCreateManyRolesInputEnvelope = {
    data: usersCreateManyRolesInput | usersCreateManyRolesInput[]
    skipDuplicates?: boolean
  }

  export type rolepermissionUpsertWithWhereUniqueWithoutRolesInput = {
    where: rolepermissionWhereUniqueInput
    update: XOR<rolepermissionUpdateWithoutRolesInput, rolepermissionUncheckedUpdateWithoutRolesInput>
    create: XOR<rolepermissionCreateWithoutRolesInput, rolepermissionUncheckedCreateWithoutRolesInput>
  }

  export type rolepermissionUpdateWithWhereUniqueWithoutRolesInput = {
    where: rolepermissionWhereUniqueInput
    data: XOR<rolepermissionUpdateWithoutRolesInput, rolepermissionUncheckedUpdateWithoutRolesInput>
  }

  export type rolepermissionUpdateManyWithWhereWithoutRolesInput = {
    where: rolepermissionScalarWhereInput
    data: XOR<rolepermissionUpdateManyMutationInput, rolepermissionUncheckedUpdateManyWithoutRolesInput>
  }

  export type usersUpsertWithWhereUniqueWithoutRolesInput = {
    where: usersWhereUniqueInput
    update: XOR<usersUpdateWithoutRolesInput, usersUncheckedUpdateWithoutRolesInput>
    create: XOR<usersCreateWithoutRolesInput, usersUncheckedCreateWithoutRolesInput>
  }

  export type usersUpdateWithWhereUniqueWithoutRolesInput = {
    where: usersWhereUniqueInput
    data: XOR<usersUpdateWithoutRolesInput, usersUncheckedUpdateWithoutRolesInput>
  }

  export type usersUpdateManyWithWhereWithoutRolesInput = {
    where: usersScalarWhereInput
    data: XOR<usersUpdateManyMutationInput, usersUncheckedUpdateManyWithoutRolesInput>
  }

  export type usersScalarWhereInput = {
    AND?: usersScalarWhereInput | usersScalarWhereInput[]
    OR?: usersScalarWhereInput[]
    NOT?: usersScalarWhereInput | usersScalarWhereInput[]
    id?: IntFilter<"users"> | number
    email?: StringFilter<"users"> | string
    fullName?: StringNullableFilter<"users"> | string | null
    avatar?: StringNullableFilter<"users"> | string | null
    password?: StringNullableFilter<"users"> | string | null
    facebookId?: StringNullableFilter<"users"> | string | null
    googleId?: StringNullableFilter<"users"> | string | null
    roleId?: IntFilter<"users"> | number
    deletedBy?: IntFilter<"users"> | number
    isDeleted?: BoolFilter<"users"> | boolean
    deletedAt?: DateTimeNullableFilter<"users"> | Date | string | null
    createdAt?: DateTimeFilter<"users"> | Date | string
    updatedAt?: DateTimeFilter<"users"> | Date | string
  }

  export type chatgroupmembersCreateWithoutUsersInput = {
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    chatgroups?: chatgroupsCreateNestedOneWithoutChatgroupmembersInput
  }

  export type chatgroupmembersUncheckedCreateWithoutUsersInput = {
    id?: number
    chatGroupId?: number | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type chatgroupmembersCreateOrConnectWithoutUsersInput = {
    where: chatgroupmembersWhereUniqueInput
    create: XOR<chatgroupmembersCreateWithoutUsersInput, chatgroupmembersUncheckedCreateWithoutUsersInput>
  }

  export type chatgroupmembersCreateManyUsersInputEnvelope = {
    data: chatgroupmembersCreateManyUsersInput | chatgroupmembersCreateManyUsersInput[]
    skipDuplicates?: boolean
  }

  export type chatgroupsCreateWithoutUsersInput = {
    keyForChatOne?: string | null
    name?: string | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    chatgroupmembers?: chatgroupmembersCreateNestedManyWithoutChatgroupsInput
    chatmessages?: chatmessagesCreateNestedManyWithoutChatgroupsInput
  }

  export type chatgroupsUncheckedCreateWithoutUsersInput = {
    id?: number
    keyForChatOne?: string | null
    name?: string | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    chatgroupmembers?: chatgroupmembersUncheckedCreateNestedManyWithoutChatgroupsInput
    chatmessages?: chatmessagesUncheckedCreateNestedManyWithoutChatgroupsInput
  }

  export type chatgroupsCreateOrConnectWithoutUsersInput = {
    where: chatgroupsWhereUniqueInput
    create: XOR<chatgroupsCreateWithoutUsersInput, chatgroupsUncheckedCreateWithoutUsersInput>
  }

  export type chatgroupsCreateManyUsersInputEnvelope = {
    data: chatgroupsCreateManyUsersInput | chatgroupsCreateManyUsersInput[]
    skipDuplicates?: boolean
  }

  export type chatmessagesCreateWithoutUsersInput = {
    messageText?: string | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    chatgroups: chatgroupsCreateNestedOneWithoutChatmessagesInput
  }

  export type chatmessagesUncheckedCreateWithoutUsersInput = {
    id?: number
    chatGroupId: number
    messageText?: string | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type chatmessagesCreateOrConnectWithoutUsersInput = {
    where: chatmessagesWhereUniqueInput
    create: XOR<chatmessagesCreateWithoutUsersInput, chatmessagesUncheckedCreateWithoutUsersInput>
  }

  export type chatmessagesCreateManyUsersInputEnvelope = {
    data: chatmessagesCreateManyUsersInput | chatmessagesCreateManyUsersInput[]
    skipDuplicates?: boolean
  }

  export type chatsCreateWithoutUsersInput = {
    message?: string | null
    roomId: string
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type chatsUncheckedCreateWithoutUsersInput = {
    id?: number
    message?: string | null
    roomId: string
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type chatsCreateOrConnectWithoutUsersInput = {
    where: chatsWhereUniqueInput
    create: XOR<chatsCreateWithoutUsersInput, chatsUncheckedCreateWithoutUsersInput>
  }

  export type chatsCreateManyUsersInputEnvelope = {
    data: chatsCreateManyUsersInput | chatsCreateManyUsersInput[]
    skipDuplicates?: boolean
  }

  export type rolesCreateWithoutUsersInput = {
    name?: string | null
    description?: string | null
    isActive?: boolean | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    rolepermission?: rolepermissionCreateNestedManyWithoutRolesInput
  }

  export type rolesUncheckedCreateWithoutUsersInput = {
    id?: number
    name?: string | null
    description?: string | null
    isActive?: boolean | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    rolepermission?: rolepermissionUncheckedCreateNestedManyWithoutRolesInput
  }

  export type rolesCreateOrConnectWithoutUsersInput = {
    where: rolesWhereUniqueInput
    create: XOR<rolesCreateWithoutUsersInput, rolesUncheckedCreateWithoutUsersInput>
  }

  export type chatgroupmembersUpsertWithWhereUniqueWithoutUsersInput = {
    where: chatgroupmembersWhereUniqueInput
    update: XOR<chatgroupmembersUpdateWithoutUsersInput, chatgroupmembersUncheckedUpdateWithoutUsersInput>
    create: XOR<chatgroupmembersCreateWithoutUsersInput, chatgroupmembersUncheckedCreateWithoutUsersInput>
  }

  export type chatgroupmembersUpdateWithWhereUniqueWithoutUsersInput = {
    where: chatgroupmembersWhereUniqueInput
    data: XOR<chatgroupmembersUpdateWithoutUsersInput, chatgroupmembersUncheckedUpdateWithoutUsersInput>
  }

  export type chatgroupmembersUpdateManyWithWhereWithoutUsersInput = {
    where: chatgroupmembersScalarWhereInput
    data: XOR<chatgroupmembersUpdateManyMutationInput, chatgroupmembersUncheckedUpdateManyWithoutUsersInput>
  }

  export type chatgroupsUpsertWithWhereUniqueWithoutUsersInput = {
    where: chatgroupsWhereUniqueInput
    update: XOR<chatgroupsUpdateWithoutUsersInput, chatgroupsUncheckedUpdateWithoutUsersInput>
    create: XOR<chatgroupsCreateWithoutUsersInput, chatgroupsUncheckedCreateWithoutUsersInput>
  }

  export type chatgroupsUpdateWithWhereUniqueWithoutUsersInput = {
    where: chatgroupsWhereUniqueInput
    data: XOR<chatgroupsUpdateWithoutUsersInput, chatgroupsUncheckedUpdateWithoutUsersInput>
  }

  export type chatgroupsUpdateManyWithWhereWithoutUsersInput = {
    where: chatgroupsScalarWhereInput
    data: XOR<chatgroupsUpdateManyMutationInput, chatgroupsUncheckedUpdateManyWithoutUsersInput>
  }

  export type chatgroupsScalarWhereInput = {
    AND?: chatgroupsScalarWhereInput | chatgroupsScalarWhereInput[]
    OR?: chatgroupsScalarWhereInput[]
    NOT?: chatgroupsScalarWhereInput | chatgroupsScalarWhereInput[]
    id?: IntFilter<"chatgroups"> | number
    keyForChatOne?: StringNullableFilter<"chatgroups"> | string | null
    name?: StringNullableFilter<"chatgroups"> | string | null
    ownerId?: IntNullableFilter<"chatgroups"> | number | null
    deletedBy?: IntFilter<"chatgroups"> | number
    isDeleted?: BoolFilter<"chatgroups"> | boolean
    deletedAt?: DateTimeNullableFilter<"chatgroups"> | Date | string | null
    createdAt?: DateTimeFilter<"chatgroups"> | Date | string
    updatedAt?: DateTimeFilter<"chatgroups"> | Date | string
  }

  export type chatmessagesUpsertWithWhereUniqueWithoutUsersInput = {
    where: chatmessagesWhereUniqueInput
    update: XOR<chatmessagesUpdateWithoutUsersInput, chatmessagesUncheckedUpdateWithoutUsersInput>
    create: XOR<chatmessagesCreateWithoutUsersInput, chatmessagesUncheckedCreateWithoutUsersInput>
  }

  export type chatmessagesUpdateWithWhereUniqueWithoutUsersInput = {
    where: chatmessagesWhereUniqueInput
    data: XOR<chatmessagesUpdateWithoutUsersInput, chatmessagesUncheckedUpdateWithoutUsersInput>
  }

  export type chatmessagesUpdateManyWithWhereWithoutUsersInput = {
    where: chatmessagesScalarWhereInput
    data: XOR<chatmessagesUpdateManyMutationInput, chatmessagesUncheckedUpdateManyWithoutUsersInput>
  }

  export type chatsUpsertWithWhereUniqueWithoutUsersInput = {
    where: chatsWhereUniqueInput
    update: XOR<chatsUpdateWithoutUsersInput, chatsUncheckedUpdateWithoutUsersInput>
    create: XOR<chatsCreateWithoutUsersInput, chatsUncheckedCreateWithoutUsersInput>
  }

  export type chatsUpdateWithWhereUniqueWithoutUsersInput = {
    where: chatsWhereUniqueInput
    data: XOR<chatsUpdateWithoutUsersInput, chatsUncheckedUpdateWithoutUsersInput>
  }

  export type chatsUpdateManyWithWhereWithoutUsersInput = {
    where: chatsScalarWhereInput
    data: XOR<chatsUpdateManyMutationInput, chatsUncheckedUpdateManyWithoutUsersInput>
  }

  export type chatsScalarWhereInput = {
    AND?: chatsScalarWhereInput | chatsScalarWhereInput[]
    OR?: chatsScalarWhereInput[]
    NOT?: chatsScalarWhereInput | chatsScalarWhereInput[]
    id?: IntFilter<"chats"> | number
    message?: StringNullableFilter<"chats"> | string | null
    userId?: IntFilter<"chats"> | number
    roomId?: StringFilter<"chats"> | string
    deletedBy?: IntFilter<"chats"> | number
    isDeleted?: BoolFilter<"chats"> | boolean
    deletedAt?: DateTimeNullableFilter<"chats"> | Date | string | null
    createdAt?: DateTimeFilter<"chats"> | Date | string
    updatedAt?: DateTimeFilter<"chats"> | Date | string
  }

  export type rolesUpsertWithoutUsersInput = {
    update: XOR<rolesUpdateWithoutUsersInput, rolesUncheckedUpdateWithoutUsersInput>
    create: XOR<rolesCreateWithoutUsersInput, rolesUncheckedCreateWithoutUsersInput>
    where?: rolesWhereInput
  }

  export type rolesUpdateToOneWithWhereWithoutUsersInput = {
    where?: rolesWhereInput
    data: XOR<rolesUpdateWithoutUsersInput, rolesUncheckedUpdateWithoutUsersInput>
  }

  export type rolesUpdateWithoutUsersInput = {
    name?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: NullableBoolFieldUpdateOperationsInput | boolean | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    rolepermission?: rolepermissionUpdateManyWithoutRolesNestedInput
  }

  export type rolesUncheckedUpdateWithoutUsersInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    isActive?: NullableBoolFieldUpdateOperationsInput | boolean | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    rolepermission?: rolepermissionUncheckedUpdateManyWithoutRolesNestedInput
  }

  export type chatgroupmembersCreateManyChatgroupsInput = {
    id?: number
    userId?: number | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type chatmessagesCreateManyChatgroupsInput = {
    id?: number
    userIdSender: number
    messageText?: string | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type chatgroupmembersUpdateWithoutChatgroupsInput = {
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    users?: usersUpdateOneWithoutChatgroupmembersNestedInput
  }

  export type chatgroupmembersUncheckedUpdateWithoutChatgroupsInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: NullableIntFieldUpdateOperationsInput | number | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type chatgroupmembersUncheckedUpdateManyWithoutChatgroupsInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: NullableIntFieldUpdateOperationsInput | number | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type chatmessagesUpdateWithoutChatgroupsInput = {
    messageText?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    users?: usersUpdateOneRequiredWithoutChatmessagesNestedInput
  }

  export type chatmessagesUncheckedUpdateWithoutChatgroupsInput = {
    id?: IntFieldUpdateOperationsInput | number
    userIdSender?: IntFieldUpdateOperationsInput | number
    messageText?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type chatmessagesUncheckedUpdateManyWithoutChatgroupsInput = {
    id?: IntFieldUpdateOperationsInput | number
    userIdSender?: IntFieldUpdateOperationsInput | number
    messageText?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type rolepermissionCreateManyPermissionsInput = {
    id?: number
    roleId: number
    isActive?: boolean | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type rolepermissionUpdateWithoutPermissionsInput = {
    isActive?: NullableBoolFieldUpdateOperationsInput | boolean | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    roles?: rolesUpdateOneRequiredWithoutRolepermissionNestedInput
  }

  export type rolepermissionUncheckedUpdateWithoutPermissionsInput = {
    id?: IntFieldUpdateOperationsInput | number
    roleId?: IntFieldUpdateOperationsInput | number
    isActive?: NullableBoolFieldUpdateOperationsInput | boolean | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type rolepermissionUncheckedUpdateManyWithoutPermissionsInput = {
    id?: IntFieldUpdateOperationsInput | number
    roleId?: IntFieldUpdateOperationsInput | number
    isActive?: NullableBoolFieldUpdateOperationsInput | boolean | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type rolepermissionCreateManyRolesInput = {
    id?: number
    permissionId: number
    isActive?: boolean | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type usersCreateManyRolesInput = {
    id?: number
    email: string
    fullName?: string | null
    avatar?: string | null
    password?: string | null
    facebookId?: string | null
    googleId?: string | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type rolepermissionUpdateWithoutRolesInput = {
    isActive?: NullableBoolFieldUpdateOperationsInput | boolean | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    permissions?: permissionsUpdateOneRequiredWithoutRolepermissionNestedInput
  }

  export type rolepermissionUncheckedUpdateWithoutRolesInput = {
    id?: IntFieldUpdateOperationsInput | number
    permissionId?: IntFieldUpdateOperationsInput | number
    isActive?: NullableBoolFieldUpdateOperationsInput | boolean | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type rolepermissionUncheckedUpdateManyWithoutRolesInput = {
    id?: IntFieldUpdateOperationsInput | number
    permissionId?: IntFieldUpdateOperationsInput | number
    isActive?: NullableBoolFieldUpdateOperationsInput | boolean | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type usersUpdateWithoutRolesInput = {
    email?: StringFieldUpdateOperationsInput | string
    fullName?: NullableStringFieldUpdateOperationsInput | string | null
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    password?: NullableStringFieldUpdateOperationsInput | string | null
    facebookId?: NullableStringFieldUpdateOperationsInput | string | null
    googleId?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    chatgroupmembers?: chatgroupmembersUpdateManyWithoutUsersNestedInput
    chatgroups?: chatgroupsUpdateManyWithoutUsersNestedInput
    chatmessages?: chatmessagesUpdateManyWithoutUsersNestedInput
    chats?: chatsUpdateManyWithoutUsersNestedInput
  }

  export type usersUncheckedUpdateWithoutRolesInput = {
    id?: IntFieldUpdateOperationsInput | number
    email?: StringFieldUpdateOperationsInput | string
    fullName?: NullableStringFieldUpdateOperationsInput | string | null
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    password?: NullableStringFieldUpdateOperationsInput | string | null
    facebookId?: NullableStringFieldUpdateOperationsInput | string | null
    googleId?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    chatgroupmembers?: chatgroupmembersUncheckedUpdateManyWithoutUsersNestedInput
    chatgroups?: chatgroupsUncheckedUpdateManyWithoutUsersNestedInput
    chatmessages?: chatmessagesUncheckedUpdateManyWithoutUsersNestedInput
    chats?: chatsUncheckedUpdateManyWithoutUsersNestedInput
  }

  export type usersUncheckedUpdateManyWithoutRolesInput = {
    id?: IntFieldUpdateOperationsInput | number
    email?: StringFieldUpdateOperationsInput | string
    fullName?: NullableStringFieldUpdateOperationsInput | string | null
    avatar?: NullableStringFieldUpdateOperationsInput | string | null
    password?: NullableStringFieldUpdateOperationsInput | string | null
    facebookId?: NullableStringFieldUpdateOperationsInput | string | null
    googleId?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type chatgroupmembersCreateManyUsersInput = {
    id?: number
    chatGroupId?: number | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type chatgroupsCreateManyUsersInput = {
    id?: number
    keyForChatOne?: string | null
    name?: string | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type chatmessagesCreateManyUsersInput = {
    id?: number
    chatGroupId: number
    messageText?: string | null
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type chatsCreateManyUsersInput = {
    id?: number
    message?: string | null
    roomId: string
    deletedBy?: number
    isDeleted?: boolean
    deletedAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type chatgroupmembersUpdateWithoutUsersInput = {
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    chatgroups?: chatgroupsUpdateOneWithoutChatgroupmembersNestedInput
  }

  export type chatgroupmembersUncheckedUpdateWithoutUsersInput = {
    id?: IntFieldUpdateOperationsInput | number
    chatGroupId?: NullableIntFieldUpdateOperationsInput | number | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type chatgroupmembersUncheckedUpdateManyWithoutUsersInput = {
    id?: IntFieldUpdateOperationsInput | number
    chatGroupId?: NullableIntFieldUpdateOperationsInput | number | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type chatgroupsUpdateWithoutUsersInput = {
    keyForChatOne?: NullableStringFieldUpdateOperationsInput | string | null
    name?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    chatgroupmembers?: chatgroupmembersUpdateManyWithoutChatgroupsNestedInput
    chatmessages?: chatmessagesUpdateManyWithoutChatgroupsNestedInput
  }

  export type chatgroupsUncheckedUpdateWithoutUsersInput = {
    id?: IntFieldUpdateOperationsInput | number
    keyForChatOne?: NullableStringFieldUpdateOperationsInput | string | null
    name?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    chatgroupmembers?: chatgroupmembersUncheckedUpdateManyWithoutChatgroupsNestedInput
    chatmessages?: chatmessagesUncheckedUpdateManyWithoutChatgroupsNestedInput
  }

  export type chatgroupsUncheckedUpdateManyWithoutUsersInput = {
    id?: IntFieldUpdateOperationsInput | number
    keyForChatOne?: NullableStringFieldUpdateOperationsInput | string | null
    name?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type chatmessagesUpdateWithoutUsersInput = {
    messageText?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    chatgroups?: chatgroupsUpdateOneRequiredWithoutChatmessagesNestedInput
  }

  export type chatmessagesUncheckedUpdateWithoutUsersInput = {
    id?: IntFieldUpdateOperationsInput | number
    chatGroupId?: IntFieldUpdateOperationsInput | number
    messageText?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type chatmessagesUncheckedUpdateManyWithoutUsersInput = {
    id?: IntFieldUpdateOperationsInput | number
    chatGroupId?: IntFieldUpdateOperationsInput | number
    messageText?: NullableStringFieldUpdateOperationsInput | string | null
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type chatsUpdateWithoutUsersInput = {
    message?: NullableStringFieldUpdateOperationsInput | string | null
    roomId?: StringFieldUpdateOperationsInput | string
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type chatsUncheckedUpdateWithoutUsersInput = {
    id?: IntFieldUpdateOperationsInput | number
    message?: NullableStringFieldUpdateOperationsInput | string | null
    roomId?: StringFieldUpdateOperationsInput | string
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type chatsUncheckedUpdateManyWithoutUsersInput = {
    id?: IntFieldUpdateOperationsInput | number
    message?: NullableStringFieldUpdateOperationsInput | string | null
    roomId?: StringFieldUpdateOperationsInput | string
    deletedBy?: IntFieldUpdateOperationsInput | number
    isDeleted?: BoolFieldUpdateOperationsInput | boolean
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}