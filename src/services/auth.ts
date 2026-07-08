// src\services\auth.ts

export const MOCK_USERS = [
  {
    email: "ivan.limbarinu@student.it",
    password: "Piemonte26!",
    name: "Ivan Limbarinu",
    avatarUri: "https://images.squarespace-cdn.com/content/v1/586d504dff7c50a1b3e8a694/1606852366669-9OATK164B1FMEZPL0ZFN/Hal+Landers++%2817+of+39%29.jpg"
  },
  {
    email: "daniele.occhi@student.it",
    password: "Torino26!",
    name: "Daniele Occhi",
    avatarUri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtmRSA9UuSuQNK258lXlm2i5mYHznvWZ4XKK_U3v_OfGmx79Yfd6HSok2p&s=10"
  },
  {
    email: "stefan.codreanu@student.it",
    password: "ItsAcademy26!",
    name: "Stefan Codreanu",
    avatarUri: "https://fad.its-ictpiemonte.it/pluginfile.php/67761/user/icon/snap/f1?rev=2015775"
  }
]

export function validateLogin(email: string, password: string) {
  return MOCK_USERS.find((u) => u.email === email.trim() && u.password === password)
}
