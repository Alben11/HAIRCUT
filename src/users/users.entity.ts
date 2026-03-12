import { AfterInsert, Entity, PrimaryGeneratedColumn, Column} from 'typeorm'; 

@Entity()                    // ← DIT à TypeORM : "Ceci est une TABLE en base de données"
export class User {          // ← Nom de la table = "user"

  @PrimaryGeneratedColumn()  // ← ID auto-incrémenté (1, 2, 3...)
  id: number;

  @Column()                  // ← COLONNE en base (VARCHAR par défaut)
  nom: string;

  @Column()                  // ← COLONNE en base
  email: string;
}

