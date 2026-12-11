export enum CharacterType {
  ASSASIN,
  MAGE,
  WARRIOR,
}

export interface Character {
  name: string;
  description: string;
  type: CharacterType;
}

export function ClassesClient() {
  return (
    <div className="classes__inner character">
      <div className={"character__portrait"}>a</div>
      <div className={"character__description"}>b</div>
    </div>
  );
}
