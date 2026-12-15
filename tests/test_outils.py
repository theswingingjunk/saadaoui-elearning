import unittest

from outils import calculer_progression, filtrer_cours, valider_email


class TestProgression(unittest.TestCase):
    def test_zero_lecon(self):
        self.assertEqual(calculer_progression(0, 10), 0)

    def test_moitie(self):
        self.assertEqual(calculer_progression(5, 10), 50)

    def test_tout_termine(self):
        self.assertEqual(calculer_progression(10, 10), 100)

    def test_total_nul(self):
        self.assertEqual(calculer_progression(3, 0), 0)

    def test_depassement_borne_a_cent(self):
        self.assertEqual(calculer_progression(12, 10), 100)


class TestFiltrage(unittest.TestCase):
    def test_filtre_par_categorie(self):
        cours = [
            {"titre": "Python", "categorie": "Data"},
            {"titre": "CSS", "categorie": "Développement web"},
        ]
        self.assertEqual(len(filtrer_cours(cours, "Data")), 1)

    def test_recherche_titre(self):
        cours = [
            {"titre": "Python", "categorie": "Data"},
            {"titre": "CSS", "categorie": "Développement web"},
        ]
        self.assertEqual(filtrer_cours(cours, "toutes", "css")[0]["titre"], "CSS")


class TestEmail(unittest.TestCase):
    def test_email_valide(self):
        self.assertTrue(valider_email("ahmed@exemple.com"))

    def test_email_sans_arobase(self):
        self.assertFalse(valider_email("ahmed.exemple.com"))


if __name__ == "__main__":
    unittest.main()
