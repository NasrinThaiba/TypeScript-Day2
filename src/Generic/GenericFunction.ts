
export function GenericFunction<S extends string | number, T extends string | number>
(v1: S, v2: T): [S, T] {
  console.log(`creating user: v1='${v1}', v2='${v2}'`);
  return [v1, v2];
}
