import unittest

from scripts.actualizar_noticias import category


class NewsCategoryTest(unittest.TestCase):
    def test_outlet_is_not_a_job_story(self):
        self.assertIsNone(category("北朝鮮 労働新聞「キム総書記が中国に向け出発」"))
        self.assertIsNone(category("労働新聞「キム総書記が中国に向け出発」"))

    def test_foreign_story_without_japanese_impact(self):
        self.assertIsNone(category("ペルーでM6.7の地震 津波のおそれなし 米海洋大気局"))
        self.assertIsNone(category("ペルーで地震 日本への津波のおそれなし"))

    def test_relevant_japanese_emergency(self):
        self.assertEqual(category("【地震情報】熊本県で震度5弱"), "Seguridad y emergencias")
        self.assertEqual(category("北朝鮮からミサイル 沖縄にJアラート 避難指示"), "Seguridad y emergencias")

    def test_transport_service_change(self):
        self.assertEqual(category("東海道・山陽新幹線 のぞみは全席指定"), "Transporte y aeropuertos")
        self.assertEqual(category("羽田空港 国内線の一部が欠航"), "Transporte y aeropuertos")
        self.assertIsNone(category("羽田空港で展示会"))

    def test_genuine_labor_and_residency_updates(self):
        self.assertEqual(category("滋賀県の最低賃金が改定"), "Trabajo y salarios")
        self.assertEqual(category("在留カード更新の手続きが変更"), "Inmigración y residencia")
